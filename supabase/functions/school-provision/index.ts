import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
  "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

type ProvisionRequest = {
  registration_id?: unknown;
};

type Registration = {
  id: string;
  school_name: string;
  admin_full_name: string;
  admin_email: string;
  status: string;
  provisioned_school_id: string | null;
  admin_auth_user_id: string | null;
  admin_invitation_status: "not_sent" | "sending" | "sent" | "failed";
};

function respond(
  body: Record<string, unknown>,
  status = 200,
): Response {
  return Response.json(body, {
    status,
    headers: corsHeaders,
  });
}

function getRequiredEnv(name: string): string {
  const value = Deno.env.get(name)?.trim();

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function getSupabaseKey(
  modernVariable: string,
  legacyVariable: string,
): string {
  const configuredValue = Deno.env.get(modernVariable)?.trim();

  if (configuredValue) {
    try {
      const parsed = JSON.parse(configuredValue);

      if (
        typeof parsed === "object" &&
        parsed !== null &&
        typeof parsed.default === "string" &&
        parsed.default.trim()
      ) {
        return parsed.default.trim();
      }
    } catch {
      // A plain-text key is also accepted.
      return configuredValue;
    }

    if (!configuredValue.startsWith("{")) {
      return configuredValue;
    }
  }

  return getRequiredEnv(legacyVariable);
}

function isValidUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(
      value,
    );
}

async function getApprovedRegistration(
  supabaseAdmin: SupabaseClient,
  registrationId: string,
): Promise<Registration> {
  const { data, error } = await supabaseAdmin
    .from("school_registration_requests")
    .select(
      "id, school_name, admin_full_name, admin_email, status, provisioned_school_id, admin_auth_user_id, admin_invitation_status",
    )
    .eq("id", registrationId)
    .maybeSingle();

  if (error) {
    console.error("Registration lookup failed:", error.code);
    throw new Error("Unable to retrieve the school registration.");
  }

  // Explicitly narrow the untyped Supabase query result.
  const row = data as unknown as Registration | null;

  if (!row) {
    throw new Error("REGISTRATION_NOT_FOUND");
  }

  if (row.status !== "approved") {
    throw new Error("REGISTRATION_NOT_APPROVED");
  }

  if (
    !row.id ||
    !row.admin_email ||
    !row.admin_full_name ||
    !row.school_name
  ) {
    throw new Error("REGISTRATION_DATA_INCOMPLETE");
  }

  return row;
}

async function getAdminAuthUser(
  supabaseAdmin: SupabaseClient,
  userId: string,
  registration: Registration,
) {
  const { data, error } = await supabaseAdmin.auth.admin.getUserById(userId);

  if (error || !data.user) {
    console.error("Stored Admin Auth user lookup failed:", error?.code);
    throw new Error("STORED_ADMIN_AUTH_USER_NOT_FOUND");
  }

  const user = data.user;
  const emailMatches = user.email?.trim().toLowerCase() ===
    registration.admin_email.trim().toLowerCase();
  const registrationMatches =
    user.user_metadata?.ischool_registration_id === registration.id;

  if (!emailMatches || !registrationMatches) {
    throw new Error("STORED_ADMIN_AUTH_USER_MISMATCH");
  }

  return user;
}

async function getOrCreateAdminAuthUser(
  supabaseAdmin: SupabaseClient,
  registration: Registration,
) {
  let adminUser;

  if (registration.admin_auth_user_id) {
    adminUser = await getAdminAuthUser(
      supabaseAdmin,
      registration.admin_auth_user_id,
      registration,
    );
  } else {
    // Create the identity without sending an email or confirming the address.
    // Resend delivery will be added separately once configured.
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email: registration.admin_email.trim().toLowerCase(),
      email_confirm: false,
      user_metadata: {
        full_name: registration.admin_full_name,
        ischool_registration_id: registration.id,
      },
    });

    if (error || !data.user) {
      console.error("Admin Auth account creation failed:", error?.code);
      throw new Error("ADMIN_AUTH_ACCOUNT_CREATION_FAILED");
    }

    adminUser = data.user;
  }

  // Persist the Auth identity before provisioning. This makes a failed
  // provisioning attempt recoverable without scanning all Auth users.
  if (registration.admin_auth_user_id !== adminUser.id) {
    const { data: updatedRows, error: updateError } = await supabaseAdmin
      .from("school_registration_requests")
      .update({ admin_auth_user_id: adminUser.id })
      .eq("id", registration.id)
      .eq("status", "approved")
      .is("admin_auth_user_id", null)
      .select("admin_auth_user_id");

    if (updateError) {
      console.error("Could not persist Admin Auth ID:", updateError.code);
      throw new Error("ADMIN_AUTH_ID_PERSIST_FAILED");
    }

    if (!updatedRows?.length) {
      // Another request may have persisted an identity first. Only reuse it
      // when it is exactly the same Auth user; never overwrite another ID.
      const { data: latestRegistration, error: reloadError } =
        await supabaseAdmin
          .from("school_registration_requests")
          .select("admin_auth_user_id")
          .eq("id", registration.id)
          .maybeSingle();

      if (
        reloadError ||
        latestRegistration?.admin_auth_user_id !== adminUser.id
      ) {
        throw new Error("ADMIN_AUTH_ID_CONFLICT");
      }
    }
  }

  return adminUser;
}

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    if (req.method !== "POST") {
      return respond({ error: "Method not allowed." }, 405);
    }

    try {
      // 1. Authenticate the requesting user.
      const authorization = req.headers.get("Authorization");
      const tokenMatch = authorization?.match(/^Bearer\s+(.+)$/i);
      const accessToken = tokenMatch?.[1]?.trim();

      if (!accessToken) {
        return respond({ error: "Authentication required." }, 401);
      }

      // 2. Load Supabase configuration.
      const supabaseUrl = getRequiredEnv("SUPABASE_URL");
      const publishableKey = getSupabaseKey(
        "SUPABASE_PUBLISHABLE_KEYS",
        "SUPABASE_ANON_KEY",
      );
      const secretKey = getSupabaseKey(
        "SUPABASE_SECRET_KEYS",
        "SUPABASE_SERVICE_ROLE_KEY",
      );

      // 3. Create separate user and administrative clients.
      const supabaseUser = createClient(
        supabaseUrl,
        publishableKey,
        {
          global: {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          },
          auth: {
            autoRefreshToken: false,
            persistSession: false,
            detectSessionInUrl: false,
          },
        },
      );

      const supabaseAdmin = createClient(
        supabaseUrl,
        secretKey,
        {
          auth: {
            autoRefreshToken: false,
            persistSession: false,
            detectSessionInUrl: false,
          },
        },
      );

      // 4. Verify the caller's Auth session.
      const {
        data: { user },
        error: authError,
      } = await supabaseUser.auth.getUser(accessToken);

      if (authError || !user) {
        return respond({ error: "Invalid or expired session." }, 401);
      }

      // 5. Verify Platform Super Admin authorization.
      const {
        data: isSuperAdmin,
        error: roleError,
      } = await supabaseUser.rpc("is_platform_super_admin");

      if (roleError) {
        console.error(
          "Super Admin verification failed:",
          roleError.code,
        );
        return respond(
          { error: "Unable to verify platform permissions." },
          500,
        );
      }

      if (isSuperAdmin !== true) {
        return respond(
          {
            error: "Only a Platform Super Admin can provision schools.",
          },
          403,
        );
      }

      // 6. Validate the request body.
      let body: ProvisionRequest;

      try {
        body = await req.json();
      } catch {
        return respond({ error: "Invalid JSON request body." }, 400);
      }

      const registrationId = typeof body.registration_id === "string"
        ? body.registration_id.trim()
        : "";

      if (!isValidUuid(registrationId)) {
        return respond(
          { error: "A valid registration ID is required." },
          400,
        );
      }

      // 7. Retrieve the approved registration. Already-provisioned
      // registrations are allowed through so the SQL RPC can safely retry.
      let registration: Registration;

      try {
        registration = await getApprovedRegistration(
          supabaseAdmin,
          registrationId,
        );
      } catch (error) {
        const message = error instanceof Error ? error.message : "";

        if (message === "REGISTRATION_NOT_FOUND") {
          return respond({ error: "School registration not found." }, 404);
        }

        if (message === "REGISTRATION_NOT_APPROVED") {
          return respond(
            {
              error: "Only approved registrations can be provisioned.",
            },
            409,
          );
        }

        if (message === "REGISTRATION_DATA_INCOMPLETE") {
          return respond(
            {
              error:
                "The registration is missing required Admin or school information.",
            },
            422,
          );
        }

        throw error;
      }

      // 8. Reuse the explicitly linked Auth identity or create it without
      // sending an email. The ID is persisted before the provisioning RPC.
      let adminUser;

      try {
        adminUser = await getOrCreateAdminAuthUser(
          supabaseAdmin,
          registration,
        );
      } catch (error) {
        const message = error instanceof Error ? error.message : "";

        if (message === "ADMIN_AUTH_ACCOUNT_CREATION_FAILED") {
          return respond(
            {
              error:
                "Could not create the Admin Auth account. Check whether this email already belongs to another Auth user.",
            },
            409,
          );
        }

        if (
          message === "STORED_ADMIN_AUTH_USER_NOT_FOUND" ||
          message === "STORED_ADMIN_AUTH_USER_MISMATCH" ||
          message === "ADMIN_AUTH_ID_CONFLICT"
        ) {
          return respond(
            {
              error:
                "The stored Admin Auth identity could not be safely verified. No school access was granted.",
            },
            409,
          );
        }

        throw error;
      }

      // 9. Provision the school using the same Auth identity.
      // The SQL function is retry-aware and does not create a duplicate school.
      const {
        data: provisioningData,
        error: provisioningError,
      } = await supabaseAdmin.rpc(
        "provision_school_from_registration",
        {
          p_registration_id: registrationId,
          p_actor_user_id: user.id,
          p_admin_auth_user_id: adminUser.id,
        },
      );

      if (provisioningError || !provisioningData) {
        console.error(
          "School provisioning RPC failed:",
          provisioningError?.code ?? "no data returned",
        );

        // Keep the Auth identity and its registration link for a safe retry.
        return respond(
          {
            error:
              "The Admin Auth identity was retained, but school provisioning failed. Retry this registration.",
            retryable: true,
            auth_user_retained: true,
            school_provisioned: false,
          },
          500,
        );
      }

      // 10. Email delivery is deliberately not attempted in this version.
      // Invitation status remains "not_sent" until Resend is configured.
      return respond(
        {
          success: true,
          message:
            "School provisioned successfully. The Admin Auth account is ready for the invitation-delivery stage.",
          school_provisioned: true,
          invitation_status: registration.admin_invitation_status,
          invitation_sent: false,
          provisioning: provisioningData,
        },
        registration.provisioned_school_id ? 200 : 201,
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";

      console.error("School provisioning error:", message);

      const safeMessages: Record<string, string> = {
        ADMIN_AUTH_ID_PERSIST_FAILED:
          "The Admin Auth identity was created, but its registration link could not be saved. Retry after checking the registration record.",
        ADMIN_AUTH_ID_CONFLICT:
          "Another provisioning attempt linked a different Admin Auth identity. Manual review is required.",
        STORED_ADMIN_AUTH_USER_NOT_FOUND:
          "The stored Admin Auth account could not be found.",
        STORED_ADMIN_AUTH_USER_MISMATCH:
          "The stored Admin Auth account does not match this registration.",
      };

      return respond(
        {
          error: safeMessages[message] ??
            "An unexpected error occurred during school provisioning.",
        },
        500,
      );
    }
  },
};
