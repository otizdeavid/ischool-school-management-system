
import { supabase } from "../config/supabase";

export async function submitSchoolRegistration(payload) {
    const { error } = await supabase
        .from("school_registration_requests")
        .insert({
            school_name: payload.school_name.trim(),
            school_email: payload.school_email.trim().toLowerCase(),
            school_phone: payload.school_phone.trim(),
            school_address: payload.school_address.trim(),
            city: payload.city.trim(),
            state: payload.state.trim(),
            country: "Nigeria",
            education_levels: payload.education_levels,

            admin_full_name: payload.admin_full_name.trim(),
            admin_email: payload.admin_email.trim().toLowerCase(),
            admin_phone: payload.admin_phone.trim(),

            student_count: Number(payload.student_count),
        });

    if (error) {
        throw error;
    }
}
