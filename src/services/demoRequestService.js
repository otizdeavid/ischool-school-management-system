
import { supabase } from "../config/supabase";

export async function submitDemoRequest(payload) {
    const schoolEmail = payload.school_email.trim().toLowerCase();

    const { error } = await supabase
        .from("demo_requests")
        .insert({
            applicant_name: payload.applicant_name.trim(),

            // Legacy database column retained for compatibility.
            // It uses the school email, not a third email address.
            email: schoolEmail,

            phone: payload.phone.trim(),
            school_name: payload.school_name.trim(),
            school_type: "private",
            education_levels: payload.education_levels,

            state: payload.state.trim(),
            city: payload.city.trim(),

            school_email: schoolEmail,

            proposed_admin_full_name:
                payload.proposed_admin_full_name.trim(),

            proposed_admin_email:
                payload.proposed_admin_email.trim().toLowerCase(),

            proposed_admin_phone:
                payload.proposed_admin_phone.trim(),

            student_count: Number(payload.student_count),

            additional_information:
                payload.additional_information?.trim() || null,
        });

    if (error) {
        throw error;
    }
}
