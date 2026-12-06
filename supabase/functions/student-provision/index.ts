
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
): Response {
  return Response.json(body, {
    status,
    headers: corsHeaders,
  });
}

function getApiKeys(
  variableName: string,
  legacyVariableName: string,
): string {
  const configuredKeys = Deno.env.get(variableName);

  if (configuredKeys) {
    const parsed = JSON.parse(configuredKeys) as Record<string, string>;
    const defaultKey = parsed.default;

    if (defaultKey) return defaultKey;
  }

  const legacyKey = Deno.env.get(legacyVariableName);

  if (legacyKey) return legacyKey;

  throw new Error(`Missing Supabase configuration: ${variableName}`);
}

function isValidUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const parsed = new Date(`${value}T00:00:00.000Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value
  );
}

type ProvisionRequest = {
  school_id: string;
  full_name: string;
  phone?: string | null;
  registration_number: string;
  password: string;
  admission_date?: string | null;
};

export default {
  async fetch(req: Request): Promise<Response> {
    if (req.method === "OPTIONS") {
      return new Response("ok", { headers: corsHeaders });
    }

    if (req.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405);
    }

    try {
      // Require a signed-in user's Supabase access token.
      const authorization = req.headers.get("Authorization");

      if (!authorization?.startsWith("Bearer ")) {
        return jsonResponse({ error: "Authentication required." }, 401);
      }

      const accessToken = authorization.slice(7).trim();

      if (!accessToken) {
        return jsonResponse({ error: "Authentication required." }, 401);
      }

      const supabaseUrl = Deno.env.get("SUPABASE_URL");

      if (!supabaseUrl) {
        throw new Error("SUPABASE_URL is not configured.");
      }

      const publishableKey = getApiKeys(
        "SUPABASE_PUBLISHABLE_KEYS",
        "SUPABASE_ANON_KEY",
      );

      const secretKey = getApiKeys(
        "SUPABASE_SECRET_KEYS",
        "SUPABASE_SERVICE_ROLE_KEY",
      );

      // User-scoped client: all authorization checks use the caller's JWT.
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

      // Privileged client: used only after caller authorization.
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

      // Verify the token against Supabase Auth.
      const {
        data: { user },
        error: authError,
      } = await supabaseUser.auth.getUser(accessToken);

      if (authError || !user) {
        return jsonResponse({ error: "Invalid or expired session." }, 401);
      }

      // Parse request.
      let body: ProvisionRequest;

      try {
        body = await req.json() as ProvisionRequest;
      } catch {
        return jsonResponse({ error: "Invalid request body." }, 400);
      }

      const schoolId =
        typeof body.school_id === "string"
          ? body.school_id.trim()
          : "";

      const fullName =
        typeof body.full_name === "string"
          ? body.full_name.trim()
          : "";

      const phone =
        typeof body.phone === "string"
          ? body.phone.trim()
          : null;

      const registrationNumber =
        typeof body.registration_number === "string"
          ? body.registration_number.trim().toUpperCase()
          : "";

      const password =
        typeof body.password === "string"
          ? body.password
          : "";

      const admissionDate =
        typeof body.admission_date === "string"
          ? body.admission_date.trim()
          : null;

      // Validate inputs before creating an Auth account.
      if (!isValidUuid(schoolId)) {
        return jsonResponse({ error: "A valid school is required." }, 400);
      }

      if (fullName.length < 2 || fullName.length > 120) {
        return jsonResponse({ error: "Enter a valid student name." }, 400);
      }

      if (
        registrationNumber.length < 1 ||
        registrationNumber.length > 50
      ) {
        return jsonResponse(
          { error: "Enter a valid registration number." },
          400,
        );
      }

      if (password.length < 8 || password.length > 128) {
        return jsonResponse(
          { error: "The initial password must contain between 8 and 128 characters." },
          400,
        );
      }

      if (phone !== null && phone.length > 30) {
        return jsonResponse(
          { error: "The phone number is too long." },
          400,
        );
      }

      if (
        admissionDate !== null &&
        !isValidDate(admissionDate)
      ) {
        return jsonResponse(
          { error: "Enter a valid admission date." },
          400,
        );
      }

      // Verify that the caller is an active Admin of this school.
      const { data: isSchoolAdmin, error: roleError } =
        await supabaseUser.rpc("has_school_role", {
          target_school_id: schoolId,
          target_role_slug: "admin",
        });

      if (roleError) {
        console.error(
          "Admin authorization check failed:",
          roleError.code ?? "unknown",
        );

        return jsonResponse(
          { error: "Unable to verify school permissions." },
          500,
        );
      }

      if (isSchoolAdmin !== true) {
        return jsonResponse(
          { error: "You are not authorized to manage students in this school." },
          403,
        );
      }

      // Confirm the school is active.
      const { data: school, error: schoolError } =
        await supabaseUser
          .from("schools")
          .select("id, status")
          .eq("id", schoolId)
          .maybeSingle();

      if (schoolError) {
        console.error(
          "School verification failed:",
          schoolError.code ?? "unknown",
        );

        return jsonResponse(
          { error: "Unable to verify the school." },
          500,
        );
      }

      if (!school || school.status !== "active") {
        return jsonResponse(
          { error: "This school is not available for student provisioning." },
          403,
        );
      }

      // Create a private Auth identity.
      // This address is never returned to the browser.
      const privateEmail =
        `student-${crypto.randomUUID()}@students.ischool.invalid`;

      const { data: authData, error: createUserError } =
        await supabaseAdmin.auth.admin.createUser({
          email: privateEmail,
          password,
          email_confirm: true,
          user_metadata: {
            full_name: fullName,
          },
        });

      if (createUserError || !authData.user) {
        console.error(
          "Student Auth creation failed:",
          createUserError?.code ?? "unknown",
        );

        return jsonResponse(
          { error: "Unable to create the student account. Check the supplied details and try again." },
          400,
        );
      }

      const studentUserId = authData.user.id;

      // Execute the protected database transaction.
      const { data: provisioningData, error: provisioningError } =
        await supabaseAdmin.rpc("provision_student_account", {
          p_admin_user_id: user.id,
          p_school_id: schoolId,
          p_student_user_id: studentUserId,
          p_full_name: fullName,
          p_phone: phone || null,
          p_registration_number: registrationNumber,
          p_admission_date: admissionDate || null,
        });

      if (provisioningError || !provisioningData?.[0]) {
        console.error(
          "Student database provisioning failed:",
          provisioningError?.code ?? "unknown",
        );

        // Compensate if the database transaction fails.
        const { error: cleanupError } =
          await supabaseAdmin.auth.admin.deleteUser(studentUserId);

        if (cleanupError) {
          console.error(
            "Student Auth cleanup failed:",
            studentUserId,
            cleanupError.code ?? "unknown",
          );
        }

        if (provisioningError?.code === "23505") {
          return jsonResponse(
            { error: "This registration number or school membership already exists." },
            409,
          );
        }

        return jsonResponse(
          { error: "Student provisioning failed. Please try again." },
          500,
        );
      }

      const student = provisioningData[0];

      return jsonResponse(
        {
          success: true,
          message: "Student account created successfully.",
          student: {
            id: student.student_id,
            membership_id: student.membership_id,
            registration_number: registrationNumber,
            full_name: fullName,
          },
        },
        201,
      );
    } catch (error) {
      console.error(
        "Unexpected student provisioning error:",
        error instanceof Error ? error.message : "Unknown error",
      );

      return jsonResponse(
        { error: "An unexpected error occurred. Please try again." },
        500,
      );
    }
  },
};
