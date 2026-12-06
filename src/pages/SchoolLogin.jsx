


import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthPageLayout from "../component/auth/AuthPageLayout";
import { signIn, signInStudent } from "../services/authService";
import { getUserAccessData } from "../services/userService";

const schoolRoles = [
    { value: "admin", label: "School Admin" },
    { value: "teacher", label: "Teacher / Employee" },
    { value: "student", label: "Student" },
    { value: "parent", label: "Parent" },
];

function SchoolLogin() {
    const navigate = useNavigate();

    const [role, setRole] = useState("admin");
    const [email, setEmail] = useState("");
    const [schoolCode, setSchoolCode] = useState("");
    const [registrationNumber, setRegistrationNumber] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [availableSchools, setAvailableSchools] = useState([]);

    const isStudent = role === "student";

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");
        setAvailableSchools([]);
        setLoading(true);

        try {
            let user;
            let student;

            if (isStudent) {
                const result = await signInStudent({
                    schoolCode,
                    registrationNumber,
                    password,
                });

                user = result.user;
                student = result.student;
            } else {
                const result = await signIn(email.trim(), password);
                user = result.user;
            }

            if (!user?.id) {
                throw new Error("Authentication could not be completed.");
            }

            const accessData = await getUserAccessData(user.id);

            const memberships = accessData.schoolMemberships ?? [];

            const eligibleMemberships = memberships.filter(
                (membership) => {
                    const hasSelectedRole = membership.roles?.some(
                        (assignedRole) => assignedRole.slug === role,
                    );

                    return (
                        membership.status === "active" &&
                        membership.school?.status === "active" &&
                        hasSelectedRole
                    );
                },
            );

            if (isStudent) {
                const studentSchool = student?.school_id;

                const studentMembership = eligibleMemberships.find(
                    (membership) =>
                        membership.school_id === studentSchool,
                );

                if (!studentMembership) {
                    throw new Error(
                        "Your student account does not have active access to this school.",
                    );
                }

                navigate(`/school/${studentMembership.school_id}`, {
                    replace: true,
                });

                return;
            }

            if (eligibleMemberships.length === 0) {
                throw new Error(
                    "This account does not have an active membership for the selected role.",
                );
            }

            if (eligibleMemberships.length === 1) {
                navigate(
                    `/school/${eligibleMemberships[0].school_id}`,
                    { replace: true },
                );

                return;
            }

            setAvailableSchools(eligibleMemberships);
        } catch (err) {
            console.error("School login failed:", err);

            setError(
                err.message === "Invalid login credentials"
                    ? "The email address or password is incorrect."
                    : err.message || "Unable to sign in. Please try again.",
            );
        } finally {
            setLoading(false);
        }
    }

    function handleSchoolSelection(schoolId) {
        navigate(`/school/${schoolId}`, { replace: true });
    }

    return (
        <AuthPageLayout
            brand="KlassNova"
            title={
                availableSchools.length > 0
                    ? "Choose Your School"
                    : "Welcome Back"
            }
            description={
                availableSchools.length > 0
                    ? "Select the school you want to access."
                    : "Sign in to your school account."
            }
        >
            {availableSchools.length > 0 ? (
                <div className="space-y-3">
                    {availableSchools.map((membership) => (
                        <button
                            key={membership.id}
                            type="button"
                            onClick={() =>
                                handleSchoolSelection(membership.school_id)
                            }
                            className="flex w-full items-center justify-between rounded-xl border border-[#E2E8F0] px-4 py-3 text-left transition hover:border-[#08266F] hover:bg-[#F5F7FB]"
                        >
                            <span>
                                <span className="block font-semibold text-[#1E293B]">
                                    {membership.school?.name ??
                                        "Your School"}
                                </span>

                                <span className="mt-1 block text-xs text-[#64748B]">
                                    {membership.school_id}
                                </span>
                            </span>

                            <span className="text-[#08266F]">→</span>
                        </button>
                    ))}

                    <button
                        type="button"
                        onClick={() => setAvailableSchools([])}
                        className="mt-3 w-full text-sm font-medium text-[#64748B] hover:text-[#08266F]"
                    >
                        Back to login
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="school-role"
                            className="mb-2 block text-sm font-medium text-[#1E293B]"
                        >
                            I am logging in as
                        </label>

                        <select
                            id="school-role"
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                            className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-3 text-sm text-[#1E293B] outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                        >
                            {schoolRoles.map((schoolRole) => (
                                <option
                                    key={schoolRole.value}
                                    value={schoolRole.value}
                                >
                                    {schoolRole.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {isStudent ? (
                        <>
                            <div>
                                <label
                                    htmlFor="school-code"
                                    className="mb-2 block text-sm font-medium text-[#1E293B]"
                                >
                                    School Code
                                </label>

                                <input
                                    id="school-code"
                                    type="text"
                                    autoComplete="organization"
                                    value={schoolCode}
                                    onChange={(event) =>
                                        setSchoolCode(event.target.value)
                                    }
                                    required
                                    maxLength={50}
                                    placeholder="Enter your school code"
                                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-3 text-sm outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="registration-number"
                                    className="mb-2 block text-sm font-medium text-[#1E293B]"
                                >
                                    Registration Number
                                </label>

                                <input
                                    id="registration-number"
                                    type="text"
                                    autoComplete="username"
                                    value={registrationNumber}
                                    onChange={(event) =>
                                        setRegistrationNumber(
                                            event.target.value,
                                        )
                                    }
                                    required
                                    maxLength={50}
                                    placeholder="Enter your registration number"
                                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-3 text-sm outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                                />
                            </div>
                        </>
                    ) : (
                        <div>
                            <label
                                htmlFor="school-email"
                                className="mb-2 block text-sm font-medium text-[#1E293B]"
                            >
                                Email Address
                            </label>

                            <input
                                id="school-email"
                                type="email"
                                autoComplete="username"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                required
                                placeholder="Enter your email address"
                                className="w-full rounded-lg border border-[#E2E8F0] px-3 py-3 text-sm outline-none transition focus:border-[#08266F] focus:ring-2 focus:ring-[#08266F]/10"
                            />
                        </div>
                    )}

                    <div>
                        <label
                            htmlFor="school-password"
                            className="mb-2 block text-sm font-medium text-[#1E293B]"
                        >
                            Password
                        </label>

                        <input
                            id="school-password"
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
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                    <p className="text-center text-xs leading-5 text-[#64748B]">
                        Students should use the school code and registration
                        number provided by their school.
                    </p>
                </form>
            )}
        </AuthPageLayout>
    );
}

export default SchoolLogin;
