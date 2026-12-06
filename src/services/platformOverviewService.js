
import { supabase } from "../config/supabase";

async function getCount(query) {
    const { count, error } = await query;

    if (error) {
        throw error;
    }

    return count ?? 0;
}

export async function getPlatformOverviewStats() {
    const [
        pendingDemos,
        pendingRegistrations,
        activeSchools,
        approvedDemos,
        approvedRegistrations,
    ] = await Promise.all([
        getCount(
            supabase
                .from("demo_requests")
                .select("id", { count: "exact", head: true })
                .in("status", ["pending", "information_requested"])
        ),

        getCount(
            supabase
                .from("school_registration_requests")
                .select("id", { count: "exact", head: true })
                .eq("status", "pending")
        ),

        getCount(
            supabase
                .from("schools")
                .select("id", { count: "exact", head: true })
                .eq("status", "active")
        ),

        getCount(
            supabase
                .from("demo_requests")
                .select("id", { count: "exact", head: true })
                .eq("status", "approved")
        ),

        getCount(
            supabase
                .from("school_registration_requests")
                .select("id", { count: "exact", head: true })
                .eq("status", "approved")
        ),
    ]);

    return {
        pendingDemos,
        pendingRegistrations,
        activeSchools,
        approvedApplications:
            approvedDemos + approvedRegistrations,
    };
}
