


import { supabase } from "../config/supabase";

// Retrieve the authenticated user's profile.
export async function getUserProfile(userId) {
    const { data, error } = await supabase
        .from("profiles")
        .select(`
            id,
            full_name,
            phone,
            avatar_url,
            created_at,
            updated_at
        `)
        .eq("id", userId)
        .maybeSingle();

    if (error) throw error;

    return data;
}

// Retrieve the user's platform-level roles.
export async function getUserPlatformRoles(userId) {
    const { data, error } = await supabase
        .from("user_platform_roles")
        .select(`
            assigned_at,
            platform_roles (
                id,
                name,
                slug,
                description
            )
        `)
        .eq("user_id", userId);

    if (error) throw error;

    return (data ?? [])
        .map((assignment) => assignment.platform_roles)
        .filter(Boolean);
}

// Retrieve the user's school memberships and assigned roles.
export async function getUserSchoolMemberships(userId) {
    const { data, error } = await supabase
        .from("school_memberships")
        .select(`
            id,
            school_id,
            user_id,
            status,
            joined_at,
            created_at,
            schools (
                id,
                name,
                slug,
                school_code,
                education_levels,
                email,
                phone,
                city,
                state,
                country,
                status
            ),
            school_membership_roles (
                assigned_at,
                school_roles (
                    id,
                    name,
                    slug,
                    description
                )
            )
        `)
        .eq("user_id", userId);

    if (error) throw error;

    return (data ?? []).map((membership) => {
    const {
        schools,
        school_membership_roles,
        ...membershipData
    } = membership;

    return {
        ...membershipData,
        school: schools,
        roles: (school_membership_roles ?? [])
            .map((assignment) => assignment.school_roles)
            .filter(Boolean),
    };
});
}

// Retrieve all role and profile information for a user.
export async function getUserAccessData(userId) {
    const [profile, platformRoles, schoolMemberships] =
        await Promise.all([
            getUserProfile(userId),
            getUserPlatformRoles(userId),
            getUserSchoolMemberships(userId),
        ]);

    return {
        profile,
        platformRoles,
        schoolMemberships,
    };
}
