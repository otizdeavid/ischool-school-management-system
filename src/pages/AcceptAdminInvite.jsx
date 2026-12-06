import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";
import { completeAdminInvitation } from "../services/adminInvitationService";

function AcceptAdminInvite() {
    const { user, loading, refreshAccess } = useAuth();
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (password.length < 8) {
            setError("Your password must contain at least 8 characters.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Your passwords do not match.");
            return;
        }

        try {
            setSubmitting(true);

            const result = await completeAdminInvitation(password);

            refreshAccess();

            navigate(`/school/${result.school_id}`, {
                replace: true,
            });
        } catch (err) {
            console.error("Admin invitation acceptance failed:", err);

            setError(
                err.message ||
                    "Unable to complete your invitation. Please try again.",
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB]">
                <p className="text-sm text-[#64748B]">
                    Verifying your invitation...
                </p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB] px-4">
                <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-8 text-center shadow-sm">
                    <h1 className="mb-3 text-xl font-semibold text-[#1E293B]">
                        Invitation unavailable
                    </h1>

                    <p className="mb-6 text-sm leading-6 text-[#64748B]">
                        We could not verify your invitation session. Your link
                        may have expired or already been used. Please request a
                        new invitation from your school administrator.
                    </p>

                    <a
                        href="/login"
                        className="inline-flex rounded-lg bg-[#08266F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#061E59]"
                    >
                        Go to login
                    </a>
                </div>
            </div>
        );
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F5F7FB] px-4 py-10">
            <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm">
                <div className="mb-7 text-center">
                    <h1 className="mb-2 text-2xl font-bold text-[#08266F]">
                        Welcome to KlassNova
                    </h1>

                    <p className="text-sm leading-6 text-[#64748B]">
                        Your Admin invitation has been verified. Set your
                        password to complete your school account setup.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-sm font-medium text-[#1E293B]"
                        >
                            Create password
                        </label>

                        <input
                            id="password"
                            type="password"
                            autoComplete="new-password"
                            required
                            minLength={8}
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)}
                            placeholder="Enter a secure password"
                            className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm outline-none focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="confirmPassword"
                            className="mb-2 block text-sm font-medium text-[#1E293B]"
                        >
                            Confirm password
                        </label>

                        <input
                            id="confirmPassword"
                            type="password"
                            autoComplete="new-password"
                            required
                            minLength={8}
                            value={confirmPassword}
                            onChange={(event) =>
                                setConfirmPassword(event.target.value)}
                            placeholder="Enter your password again"
                            className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-sm outline-none focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                        />
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
                        >
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full rounded-lg bg-[#08266F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#061E59] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {submitting
                            ? "Completing account setup..."
                            : "Set Password & Continue"}
                    </button>
                </form>

                <p className="mt-6 text-center text-xs leading-5 text-[#64748B]">
                    Your password is securely managed by Aula Forge Team. iSchool will
                    never display or retrieve it.
                </p>
            </div>
        </main>
    );
}

export default AcceptAdminInvite;
