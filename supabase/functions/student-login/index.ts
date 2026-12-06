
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
    if (parsed.default) return parsed.default;
  }

  const legacyKey = Deno.env.get(legacyVariableName);
  if (legacyKey) return legacyKey;

  throw new Error(`Missing Supabase configuration: ${variableName}`);
}

function normalizeSchoolCode(value: string): string {
  return value.trim().toUpperCase();
}

function normalizeRegistrationNumber(value: string): string {
  return value.trim().toUpperCase();
}

type StudentLoginRequest = {
  school_code: string;
  registration_number: string;
  password: string;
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
      let body: StudentLoginRequest;

      try {
        body = await req.json() as StudentLoginRequest;
      } catch {
        return jsonResponse({ error: "Invalid request body." }, 400);
      }

      const schoolCode =
        typeof body.school_code === "string"
          ? normalizeSchoolCode(body.school_code)
          : "";

      const registrationNumber =
        typeof body.registration_number === "string"
          ? normalizeRegistrationNumber(body.registration_number)
          : "";

      const password =
        typeof body.password === "string"
          ? body.password
          : "";

      if (
        !schoolCode ||
        schoolCode.length > 50 ||
        !registrationNumber ||
        registrationNumber.length > 50 ||
        !password ||
        password.length > 128
      ) {
        return jsonResponse(
          { error: "Invalid school code, registration number, or password." },
          400,
        );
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

      const supabaseAuth = createClient(
        supabaseUrl,
        publishableKey,
        {
          auth: {
            autoRefreshToken: false,
            persistSession: false,
            detectSessionInUrl: false,
          },
        },
      );

      // Find the active school using its school code.
      const { data: school, error: schoolError } =
        await supabaseAdmin
          .from("schools")
          .select("id")
          .eq("school_code", schoolCode)
          .eq("status", "active")
          .maybeSingle();

      if (schoolError) {
        console.error(
          "Student login school lookup failed:",
          schoolError.code ?? "unknown",
        );

        return jsonResponse(
          { error: "Unable to process login. Please try again." },
          500,
        );
      }

      if (!school) {
        return jsonResponse(
          { error: "Invalid school code, registration number, or password." },
          401,
        );
      }

      // Resolve the student identity and its membership.
      const { data: student, error: studentError } =
        await supabaseAdmin
          .from("students")
          .select(`
            id,
            registration_number,
            status,
            membership:school_memberships!inner (
              id,
              user_id,
              status,
              school_id
            )
          `)
          .eq("school_id", school.id)
          .eq("registration_number", registrationNumber)
          .maybeSingle();

      if (studentError) {
        console.error(
          "Student login identity lookup failed:",
          studentError.code ?? "unknown",
        );

        return jsonResponse(
          { error: "Unable to process login. Please try again." },
          500,
        );
      }

      const membership = Array.isArray(student?.membership)
        ? student.membership[0]
        : student?.membership;

      if (
        !student ||
        !membership ||
        membership.status !== "active" ||
        membership.school_id !== school.id ||
        !["active", "graduated"].includes(student.status)
      ) {
        return jsonResponse(
          { error: "Invalid school code, registration number, or password." },
          401,
        );
      }

      // Retrieve the private Supabase Auth email internally.
      const { data: authUserData, error: authUserError } =
        await supabaseAdmin.auth.admin.getUserById(membership.user_id);

      const privateEmail = authUserData.user?.email;

      if (authUserError || !privateEmail) {
        console.error(
          "Student Auth identity lookup failed:",
          authUserError?.code ?? "unknown",
        );

        return jsonResponse(
          { error: "Invalid school code, registration number, or password." },
          401,
        );
      }

      // Authenticate with Supabase Auth.
      const { data: authData, error: authError } =
        await supabaseAuth.auth.signInWithPassword({
          email: privateEmail,
          password,
        });

      if (authError || !authData.session || !authData.user) {
        return jsonResponse(
          { error: "Invalid school code, registration number, or password." },
          401,
        );
      }

      return jsonResponse({
        success: true,
        message: "Login successful.",
        session: authData.session,
        user: {
          id: authData.user.id,
          full_name: authData.user.user_metadata?.full_name ?? null,
          student_id: student.id,
          membership_id: membership.id,
          school_id: school.id,
          registration_number: student.registration_number,
          student_status: student.status,
        },
      });
    } catch (error) {
      console.error(
        "Unexpected student login error:",
        error instanceof Error ? error.message : "Unknown error",
      );

      return jsonResponse(
        { error: "An unexpected error occurred. Please try again." },
        500,
      );
    }
  },
};
