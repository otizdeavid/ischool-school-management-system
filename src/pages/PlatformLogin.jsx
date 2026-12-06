


import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthPageLayout from "../component/auth/AuthPageLayout";
import { signIn, signOut } from "../services/authService";
import { getUserAccessData } from "../services/userService";

function PlatformLogin() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const { user } = await signIn(email.trim(), password);

            if (!user?.id) {
                throw new Error("Authentication could not be completed.");
            }

            const accessData = await getUserAccessData(user.id);

            const isSuperAdmin = accessData.platformRoles?.some(
                (platformRole) =>
                    platformRole.slug === "super_admin",
            );

            if (!isSuperAdmin) {
                await signOut();

                throw new Error(
                    "This account is not authorised to access AulaForge platform administration.",
                );
            }

            navigate("/platform", { replace: true });
        } catch (err) {
            console.error("Platform login failed:", err);

            setError(
                err.message === "Invalid login credentials"
                    ? "The email address or password is incorrect."
                    : err.message || "Unable to sign in. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <AuthPageLayout
            brand="AulaForge"
            title="Platform Administration"
            description="Sign in to manage iSchool.ng applications and schools."
        >
            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label
                        htmlFor="platform-email"
                        className="mb-2 block text-sm font-medium text-[#1E293B]"
                    >
                        Administrator Email
                    </label>

                    <input
                        id="platform-email"
                        type="email"
                        autoComplete="username"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                        placeholder="Enter your administrator email"
                        className="w-full rounded-lg border border-[#E2E8F0] px-3 py-3 text-sm outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                    />
                </div>

                <div>
                    <label
                        htmlFor="platform-password"
                        className="mb-2 block text-sm font-medium text-[#1E293B]"
                    >
                        Password
                    </label>

                    <input
                        id="platform-password"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                        maxLength={128}
                        placeholder="Enter your password"
                        className="w-full rounded-lg border border-[#E2E8F0] px-3 py-3 text-sm outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                    />
                </div>

                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-3 text-sm text-red-700"
                    >
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-[#08266F] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#061D58] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? "Verifying access..." : "Sign In"}
                </button>

                <p className="text-center text-xs leading-5 text-[#64748B]">
                    This portal is restricted to authorised AulaForge
                    platform administrators.
                </p>
            </form>
        </AuthPageLayout>
    );
}

export default PlatformLogin;
