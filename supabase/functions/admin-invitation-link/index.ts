import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: unknown, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
        },
    });
}

function getRequiredEnv(name: string) {
    const value = Deno.env.get(name);
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`);
    }
    return value;
}

function getInviteRedirectUrl() {
    const raw = getRequiredEnv("SCHOOL_ADMIN_INVITE_REDIRECT_URL");
    const url = new URL(raw);

    const localHost = ["localhost", "127.0.0.1"].includes(url.hostname);
    if (url.protocol !== "https:" && !(localHost && url.protocol === "http:")) {
        throw new Error(
            "Admin invitation redirect URL must use HTTPS (except localhost for development).",
        );
    }

    if (url.pathname !== "/accept-admin-invite" || url.search || url.hash) {
        throw new Error(
            "Admin invitation redirect URL must point directly to /accept-admin-invite.",
        );
    }

    return url.toString();
}

function normalizeEmail(value: string | null | undefined) {
    return (value ?? "").trim().toLowerCase();
}

Deno.serve(async (request) => {
    if (request.method === "OPTIONS") {
        return new Response("ok", { headers: corsHeaders });
    }

    if (request.method !== "POST") {
        return jsonResponse(
            { success: false, error: "Method not allowed." },
            405,
        );
    }

    try {
        const authorization = request.headers.get("Authorization");
        if (!authorization?.startsWith("Bearer ")) {
            return jsonResponse({
                success: false,
                error: "A valid signed-in session is required.",
            }, 401);
        }

        const supabaseUrl = getRequiredEnv("SUPABASE_URL");
        const publishableKey = Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ??
            Deno.env.get("SUPABASE_ANON_KEY");
        const secretKey = Deno.env.get("SUPABASE_SECRET_KEY") ??
            Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

        if (!publishableKey || !secretKey) {
            throw new Error(
                "Supabase publishable/anon key and secret/service-role key are required.",
            );
        }

        const supabaseUser = createClient(supabaseUrl, publishableKey, {
            global: { headers: { Authorization: authorization } },
            auth: {
                autoRefreshToken: false,
                persistSession: false,
                detectSessionInUrl: false,
            },
        });

        const supabaseAdmin = createClient(supabaseUrl, secretKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
                detectSessionInUrl: false,
            },
        });

        const accessToken = authorization.slice("Bearer ".length).trim();
        const { data: authData, error: authError } = await supabaseUser.auth
            .getUser(
                accessToken,
            );
        if (authError || !authData.user) {
            return jsonResponse({
                success: false,
                error: "Your session is invalid or expired.",
            }, 401);
        }

        const { data: isSuperAdmin, error: roleError } = await supabaseUser.rpc(
            "is_platform_super_admin",
        );
        if (roleError || isSuperAdmin !== true) {
            return jsonResponse({
                success: false,
                error:
                    "Only a Platform Super Admin can generate Admin invitation links.",
            }, 403);
        }

        const body = await request.json().catch(() => null);
        const registrationId = body?.registration_id;
        if (
            typeof registrationId !== "string" ||
            !/^[0-9a-f-]{36}$/i.test(registrationId)
        ) {
            return jsonResponse({
                success: false,
                error: "A valid registration ID is required.",
            }, 400);
        }

        const { data: registration, error: registrationError } =
            await supabaseAdmin
                .from("school_registration_requests")
                .select(
                    "id, school_name, admin_full_name, admin_email, status, provisioned_school_id, admin_auth_user_id, admin_invitation_status",
                )
                .eq("id", registrationId)
                .maybeSingle();

        if (registrationError) throw registrationError;
        if (!registration) {
            return jsonResponse({
                success: false,
                error: "School registration not found.",
            }, 404);
        }
        if (registration.status !== "approved") {
            return jsonResponse({
                success: false,
                error:
                    "Only approved registrations can receive an Admin invitation.",
            }, 409);
        }
        if (
            !registration.provisioned_school_id ||
            !registration.admin_auth_user_id
        ) {
            return jsonResponse({
                success: false,
                error:
                    "Provision the school and Admin account before generating an invitation.",
            }, 409);
        }

        const { data: school, error: schoolError } = await supabaseAdmin
            .from("schools")
            .select("id, status")
            .eq("id", registration.provisioned_school_id)
            .maybeSingle();
        if (schoolError) throw schoolError;
        if (!school || school.status !== "active") {
            return jsonResponse({
                success: false,
                error: "The provisioned school is not active.",
            }, 409);
        }

        const { data: adminUserData, error: adminUserError } =
            await supabaseAdmin.auth.admin.getUserById(
                registration.admin_auth_user_id,
            );
        if (adminUserError) throw adminUserError;

        const adminUser = adminUserData.user;
        if (
            !adminUser ||
            normalizeEmail(adminUser.email) !==
                normalizeEmail(registration.admin_email)
        ) {
            return jsonResponse({
                success: false,
                error:
                    "The stored Admin Auth account does not match the registration email.",
            }, 409);
        }
        if (
            adminUser.user_metadata?.ischool_registration_id !== registration.id
        ) {
            return jsonResponse({
                success: false,
                error:
                    "The Admin Auth account is not linked to this registration.",
            }, 409);
        }

        const { data: membership, error: membershipError } = await supabaseAdmin
            .from("school_memberships")
            .select("id, status")
            .eq("school_id", registration.provisioned_school_id)
            .eq("user_id", registration.admin_auth_user_id)
            .maybeSingle();
        if (membershipError) throw membershipError;
        if (!membership) {
            return jsonResponse({
                success: false,
                error: "The Admin school membership was not found.",
            }, 409);
        }
        if (membership.status === "active") {
            return jsonResponse({
                success: false,
                error: "This Admin membership is already active.",
            }, 409);
        }
        if (membership.status !== "invited") {
            return jsonResponse({
                success: false,
                error: "The Admin membership is not in an invited state.",
            }, 409);
        }

        const { data: adminRole, error: adminRoleError } = await supabaseAdmin
            .from("school_roles")
            .select("id")
            .eq("slug", "admin")
            .maybeSingle();
        if (adminRoleError) throw adminRoleError;
        if (!adminRole) {
            return jsonResponse({
                success: false,
                error: "The school Admin role is not configured.",
            }, 500);
        }

        const { data: roleAssignment, error: roleAssignmentError } =
            await supabaseAdmin
                .from("school_membership_roles")
                .select("membership_id")
                .eq("membership_id", membership.id)
                .eq("role_id", adminRole.id)
                .maybeSingle();
        if (roleAssignmentError) throw roleAssignmentError;
        if (!roleAssignment) {
            return jsonResponse({
                success: false,
                error: "The invited user does not have the school Admin role.",
            }, 409);
        }

        const redirectTo = getInviteRedirectUrl();
        const { data: linkData, error: linkError } = await supabaseAdmin.auth
            .admin.generateLink({
                type: "recovery",
                email: registration.admin_email,
                options: {
                    redirectTo,
                },
            });

        if (linkError) {
            await supabaseAdmin
                .from("school_registration_requests")
                .update({
                    admin_invitation_status: "failed",
                    admin_invitation_error: linkError.message,
                })
                .eq("id", registration.id);
            throw linkError;
        }

        const generatedUserId = linkData.user?.id;
        if (generatedUserId !== registration.admin_auth_user_id) {
            return jsonResponse({
                success: false,
                error:
                    "Auth returned a different user for this invitation. No link was returned; verify the existing Admin Auth account before retrying.",
            }, 409);
        }

        const actionLink = linkData.properties?.action_link;
        if (!actionLink) {
            throw new Error(
                "Supabase Auth did not return an invitation action link.",
            );
        }

        const { error: statusUpdateError } = await supabaseAdmin
            .from("school_registration_requests")
            .update({
                admin_invitation_status: "generated",
                admin_invitation_error: null,
            })
            .eq("id", registration.id);
        if (statusUpdateError) throw statusUpdateError;

        return jsonResponse({
            success: true,
            action_link: actionLink,
            status: "generated",
            message:
                "Admin invitation link generated. It has not been emailed.",
        });
    } catch (error) {
        console.error("Admin invitation link generation failed:", error);
        return jsonResponse({
            success: false,
            error: error instanceof Error
                ? error.message
                : "Unable to generate the Admin invitation link.",
        }, 500);
    }
});
