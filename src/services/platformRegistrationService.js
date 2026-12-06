import { supabase } from "../config/supabase";

const REGISTRATION_COLUMNS = `
    id,
    school_name,
    school_email,
    school_phone,
    school_address,
    city,
    state,
    country,
    education_levels,
    admin_full_name,
    admin_email,
    admin_phone,
    student_count,
    status,
    reviewed_by,
    reviewed_at,
    rejection_reason,
    review_note,
    provisioned_school_id,
    created_at,
    updated_at,
    admin_auth_user_id,
    admin_invitation_status,
    admin_invitation_sent_at,
    admin_invitation_error
`;

export async function getSchoolRegistrations({
    status = "all",
    search = "",
    page = 1,
    pageSize = 20,
} = {}) {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from("school_registration_requests")
        .select(REGISTRATION_COLUMNS, {
            count: "exact",
        })
        .order("created_at", {
            ascending: false,
        })
        .range(from, to);

    if (status !== "all") {
        query = query.eq("status", status);
    }

    const searchTerm = search.trim();

    if (searchTerm) {
        query = query.ilike("school_name", `%${searchTerm}%`);
    }

    const { data, error, count } = await query;

    if (error) throw error;

    return {
        applications: data ?? [],
        total: count ?? 0,
    };
}

export async function reviewSchoolRegistration({
    applicationId,
    decision,
    reason = null,
}) {
    const { data, error } = await supabase.rpc("review_application", {
        p_application_type: "registration",
        p_application_id: applicationId,
        p_decision: decision,
        p_reason: reason?.trim() || null,
    });

    if (error) throw error;

    return data;
}

async function getFunctionErrorMessage(
    error,
    fallback = "School provisioning failed.",
) {
    let message = error?.message || fallback;

    if (error?.context && typeof error.context.json === "function") {
        try {
            const response = error.context.clone
                ? error.context.clone()
                : error.context;
            const responseBody = await response.json();

            if (responseBody?.error) {
                message = responseBody.error;
            }
        } catch {
            // Keep the original Supabase error message.
        }
    }

    return message;
}

export async function provisionSchool(registrationId) {
    if (!registrationId) {
        throw new Error("A school registration ID is required.");
    }

    const { data, error } = await supabase.functions.invoke("school-provision", {
        body: {
            registration_id: registrationId,
        },
    });

    if (error) {
        throw new Error(await getFunctionErrorMessage(error));
    }

    if (!data?.success) {
        throw new Error(data?.error || "Unable to provision this school.");
    }

    return data;
}

export async function generateAdminInvitationLink(registrationId) {
    if (!registrationId) {
        throw new Error("A school registration ID is required.");
    }

    const { data, error } = await supabase.functions.invoke(
        "admin-invitation-link",
        {
            body: {
                registration_id: registrationId,
            },
        },
    );

    if (error) {
        throw new Error(
            await getFunctionErrorMessage(
                error,
                "Admin invitation link generation failed.",
            ),
        );
    }

    if (!data?.success || !data?.action_link) {
        throw new Error(
            data?.error || "Unable to generate the Admin invitation link.",
        );
    }

    return data;
}
