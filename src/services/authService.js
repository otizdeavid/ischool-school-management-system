
import { supabase } from "../config/supabase";

// Register a new user.
export async function signUp(email, password, metadata = {}) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: metadata,
        },
    });

    if (error) throw error;

    return data;
}

// Sign in an existing email-based user.
export async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) throw error;

    return data;
}

// Sign in a student using school code and registration number.
export async function signInStudent({
    schoolCode,
    registrationNumber,
    password,
}) {
    const { data, error } = await supabase.functions.invoke(
        "student-login",
        {
            body: {
                school_code: schoolCode,
                registration_number: registrationNumber,
                password,
            },
        },
    );

    if (error) {
        throw error;
    }

    if (!data?.session?.access_token || !data?.session?.refresh_token) {
        throw new Error(
            data?.error || "Student login could not be completed.",
        );
    }

    const { data: sessionData, error: sessionError } =
        await supabase.auth.setSession({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
        });

    if (sessionError) throw sessionError;

    return {
        user: sessionData.user,
        student: data.user,
    };
}

// Sign out the current user.
export async function signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) throw error;
}

// Retrieve the current session.
export async function getCurrentSession() {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    return data.session;
}

// Listen for authentication changes.
export function onAuthStateChange(callback) {
    const { data } = supabase.auth.onAuthStateChange(callback);

    return data.subscription;
}
