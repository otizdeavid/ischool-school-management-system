
import { supabase } from "../config/supabase";

// Set the Admin's password and request secure membership activation.
export async function completeAdminInvitation(password) {
    const {
        data: { user },
        error: sessionError,
    } = await supabase.auth.getUser();

    if (sessionError) throw sessionError;

    if (!user) {
        throw new Error(
            "Your invitation session is invalid or has expired. Please open your invitation link again."
        );
    }

    // Supabase Auth securely establishes the user's password.
    const { data: updatedUser, error: passwordError } =
        await supabase.auth.updateUser({ password });

    if (passwordError) throw passwordError;

    if (!updatedUser.user) {
        throw new Error(
            "Your password could not be confirmed. Please try again."
        );
    }

    // The database independently verifies identity, registration,
    // school, membership and Admin role before activation.
    const { data, error: activationError } =
        await supabase.rpc(
            "accept_school_admin_invitation"
        );

    if (activationError) throw activationError;

    if (!data?.success || !data?.school_id) {
        throw new Error(
            "Your password was saved, but school access could not be activated. Please try again."
        );
    }

    return data;
}
