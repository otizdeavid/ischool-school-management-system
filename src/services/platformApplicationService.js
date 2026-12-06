

import { supabase } from "../config/supabase";

const DEMO_APPLICATION_COLUMNS = `
    id,
    applicant_name,
    email,
    phone,
    school_name,
    school_type,
    education_levels,
    state,
    city,
    school_email,
    proposed_admin_full_name,
    proposed_admin_email,
    proposed_admin_phone,
    student_count,
    estimated_student_count,
    estimated_student_range,
    additional_information,
    status,
    rejection_reason,
    review_note,
    reviewed_at,
    reviewed_by,
    created_at,
    updated_at
`;

export async function getDemoApplications({
    status = "all",
    search = "",
    page = 1,
    pageSize = 20,
} = {}) {
    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
        .from("demo_requests")
        .select(DEMO_APPLICATION_COLUMNS, {
            count: "exact",
        })
        .order("created_at", {
            ascending: false,
        })
        .range(from, to);

    if (status !== "all") {
        query = query.eq("status", status);
    }

    if (search.trim()) {
        query = query.ilike(
            "school_name",
            `%${search.trim()}%`
        );
    }

    const { data, error, count } = await query;

    if (error) {
        throw error;
    }

    return {
        applications: data ?? [],
        total: count ?? 0,
    };
}

export async function reviewDemoApplication({
    applicationId,
    decision,
    reason = null,
}) {
    const { data, error } = await supabase.rpc(
        "review_application",
        {
            p_application_type: "demo",
            p_application_id: applicationId,
            p_decision: decision,
            p_reason: reason?.trim() || null,
        }
    );

    if (error) {
        throw error;
    }

    return data;
}
