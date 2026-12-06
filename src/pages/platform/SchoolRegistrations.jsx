import { useCallback, useEffect, useRef, useState } from "react";

import {
    getSchoolRegistrations,
    provisionSchool,
    generateAdminInvitationLink,
    reviewSchoolRegistration,
} from "../../services/platformRegistrationService";

const PAGE_SIZE = 20;

const STATUS_OPTIONS = [
    { value: "all", label: "All registrations" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
];

function formatDate(value) {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("en-NG", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(date);
}

function StatusBadge({ status }) {
    const styles = {
        pending: "bg-amber-50 text-amber-700",
        approved: "bg-green-50 text-green-700",
        rejected: "bg-red-50 text-red-700",
        provisioned: "bg-green-50 text-green-700",
        not_provisioned: "bg-slate-100 text-slate-600",
        created: "bg-green-50 text-green-700",
        not_created: "bg-slate-100 text-slate-600",
        not_sent: "bg-amber-50 text-amber-700",
        sending: "bg-blue-50 text-blue-700",
        sent: "bg-green-50 text-green-700",
        failed: "bg-red-50 text-red-700",
        generated: "bg-blue-50 text-blue-700",
    };

    const labels = {
        pending: "Pending",
        approved: "Approved",
        rejected: "Rejected",
        provisioned: "Provisioned",
        not_provisioned: "Not provisioned",
        created: "Created",
        not_created: "Not created",
        not_sent: "Pending email setup",
        sending: "Sending",
        sent: "Invitation sent",
        failed: "Invitation failed",
        generated: "Link generated (not emailed)",
    };

    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                styles[status] ?? "bg-slate-100 text-slate-600"
            }`}
        >
            {labels[status] ?? status}
        </span>
    );
}

function Detail({ label, value }) {
    return (
        <div className="min-w-0">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-1 break-words text-sm font-medium text-slate-800">
                {value || "—"}
            </p>
        </div>
    );
}

function SchoolRegistrations() {
    const [applications, setApplications] = useState([]);
    const [total, setTotal] = useState(0);

    const [status, setStatus] = useState("all");
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selected, setSelected] = useState(null);

    const [decision, setDecision] = useState("");
    const [reason, setReason] = useState("");
    const [reviewing, setReviewing] = useState(false);
    const [reviewError, setReviewError] = useState("");

    const [provisioning, setProvisioning] = useState(false);
    const [provisionError, setProvisionError] = useState("");
    const [provisionSuccess, setProvisionSuccess] = useState("");

    const [linkGenerating, setLinkGenerating] = useState(false);
    const [invitationLink, setInvitationLink] = useState("");
    const [linkError, setLinkError] = useState("");
    const [copyMessage, setCopyMessage] = useState("");

    const requestIdRef = useRef(0);

    // Debounce search input.
    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            setSearch(searchInput.trim());
            setPage(1);
        }, 350);

        return () => window.clearTimeout(timeoutId);
    }, [searchInput]);

    // Load registrations. Request IDs prevent outdated responses
    // from overwriting newer results.

    const loadApplications = useCallback(async () => {
        const requestId = ++requestIdRef.current;

        // Allow the effect to finish before updating loading state.
        await Promise.resolve();

        if (requestId !== requestIdRef.current) {
            return null;
        }

        setLoading(true);
        setError("");

        try {
            const result = await getSchoolRegistrations({
                status,
                search,
                page,
                pageSize: PAGE_SIZE,
            });

            if (requestId !== requestIdRef.current) {
                return null;
            }

            setApplications(result.applications);
            setTotal(result.total);

            return result;
        } catch (err) {
            console.error(
                "Unable to load school registrations:",
                err,
            );

            if (requestId === requestIdRef.current) {
                setError(
                    "Unable to load registrations. Please try again.",
                );
            }

            return null;
        } finally {
            if (requestId === requestIdRef.current) {
                setLoading(false);
            }
        }
    }, [status, search, page]);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => {
            void loadApplications();
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [loadApplications]);

    const openApplication = (application) => {
        setSelected(application);

        setDecision("");
        setReason("");
        setReviewError("");

        setProvisionError("");
        setProvisionSuccess("");
        setInvitationLink("");
        setLinkError("");
        setCopyMessage("");
    };

    const closeApplication = () => {
        if (reviewing || provisioning || linkGenerating) return;

        setSelected(null);

        setDecision("");
        setReason("");
        setReviewError("");

        setProvisionError("");
        setProvisionSuccess("");
        setInvitationLink("");
        setLinkError("");
        setCopyMessage("");
    };

    const submitReview = async () => {
        if (!selected || !decision || reviewing) return;

        if (decision === "rejected" && !reason.trim()) {
            setReviewError("Please provide a rejection reason.");
            return;
        }

        setReviewing(true);
        setReviewError("");

        try {
            await reviewSchoolRegistration({
                applicationId: selected.id,
                decision,
                reason,
            });

            setSelected(null);
            setDecision("");
            setReason("");

            await loadApplications();
        } catch (err) {
            console.error(
                "Unable to review registration:",
                err,
            );

            setReviewError(
                err.message ||
                    "Unable to complete the review. Please try again.",
            );
        } finally {
            setReviewing(false);
        }
    };

    const handleProvisionSchool = async () => {
        if (
            !selected ||
            selected.status !== "approved" ||
            selected.provisioned_school_id ||
            provisioning
        ) {
            return;
        }

        setProvisioning(true);
        setProvisionError("");
        setProvisionSuccess("");

        try {
            const result = await provisionSchool(selected.id);

            const provisioningData = result.provisioning ?? {};

            const schoolId = provisioningData.school_id ??
                provisioningData.provisioned_school_id ??
                null;

            setProvisionSuccess(
                result.message ||
                    "School provisioned successfully. Admin invitation is pending email configuration.",
            );

            // Update the selected record immediately.
            setSelected((current) => ({
                ...current,
                provisioned_school_id: schoolId ||
                    current.provisioned_school_id,
            }));

            // Refresh the registration list and selected record.
            const refreshed = await loadApplications();

            const updatedApplication = refreshed?.applications.find(
                (application) => application.id === selected.id,
            );

            if (updatedApplication) {
                setSelected(updatedApplication);
            }
        } catch (err) {
            console.error(
                "Unable to provision school:",
                err,
            );

            setProvisionError(
                err.message ||
                    "Unable to provision this school. Please try again.",
            );
        } finally {
            setProvisioning(false);
        }
    };

    const handleGenerateInvitationLink = async () => {
        if (
            !selected ||
            selected.status !== "approved" ||
            !selected.provisioned_school_id ||
            !selected.admin_auth_user_id ||
            linkGenerating
        ) {
            return;
        }

        setLinkGenerating(true);
        setLinkError("");
        setCopyMessage("");
        setInvitationLink("");

        try {
            const result = await generateAdminInvitationLink(selected.id);

            setInvitationLink(result.action_link);

            const refreshed = await loadApplications();
            const updatedApplication = refreshed?.applications.find(
                (application) => application.id === selected.id,
            );

            if (updatedApplication) {
                setSelected(updatedApplication);
            } else {
                setSelected((current) => ({
                    ...current,
                    admin_invitation_status: "generated",
                }));
            }
        } catch (err) {
            console.error("Unable to generate Admin invitation link:", err);
            setLinkError(
                err.message || "Unable to generate the invitation link. Please try again.",
            );
        } finally {
            setLinkGenerating(false);
        }
    };

    const handleCopyInvitationLink = async () => {
        if (!invitationLink) return;

        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard access is unavailable in this browser.");
            }

            await navigator.clipboard.writeText(invitationLink);
            setCopyMessage("Invitation link copied.");
        } catch (err) {
            console.error("Unable to copy Admin invitation link:", err);
            setCopyMessage("Copy failed. Select the link above and copy it manually.");
        }
    };

    const totalPages = Math.max(
        1,
        Math.ceil(total / PAGE_SIZE),
    );

    const isBusy = reviewing || provisioning || linkGenerating;

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-slate-900">
                    School Registrations
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Review and provision schools applying to join Klassnova.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">
                        Registrations found
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-slate-900">
                        {total}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">
                        Current page
                    </p>

                    <p className="mt-2 text-2xl font-semibold text-slate-900">
                        {page} / {totalPages}
                    </p>
                </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                    <input
                        type="search"
                        value={searchInput}
                        onChange={(event) => setSearchInput(event.target.value)}
                        placeholder="Search by school name..."
                        className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />

                    <select
                        value={status}
                        onChange={(event) => {
                            setStatus(event.target.value);
                            setPage(1);
                        }}
                        className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
                    >
                        {STATUS_OPTIONS.map((option) => (
                            <option
                                key={option.value}
                                value={option.value}
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>

                {error && (
                    <div className="mb-4 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                        {error}

                        <button
                            type="button"
                            onClick={loadApplications}
                            className="ml-2 font-semibold underline"
                        >
                            Retry
                        </button>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[700px] text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                                <th className="px-3 py-3 font-medium">
                                    School
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Proposed Admin
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Students
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Submitted
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Status
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {loading
                                ? (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-3 py-10 text-center text-slate-500"
                                        >
                                            Loading registrations...
                                        </td>
                                    </tr>
                                )
                                : applications.length === 0
                                ? (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-3 py-10 text-center text-slate-500"
                                        >
                                            No registrations found.
                                        </td>
                                    </tr>
                                )
                                : (
                                    applications.map((application) => (
                                        <tr
                                            key={application.id}
                                            className="hover:bg-slate-50"
                                        >
                                            <td className="px-3 py-4">
                                                <p className="font-medium text-slate-800">
                                                    {application.school_name}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {application.school_email}
                                                </p>
                                            </td>

                                            <td className="px-3 py-4">
                                                <p className="text-slate-700">
                                                    {application
                                                        .admin_full_name}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {application.admin_email}
                                                </p>
                                            </td>

                                            <td className="px-3 py-4 text-slate-600">
                                                {application.student_count}
                                            </td>

                                            <td className="px-3 py-4 text-slate-600">
                                                {formatDate(
                                                    application.created_at,
                                                )}
                                            </td>

                                            <td className="px-3 py-4">
                                                <StatusBadge
                                                    status={application.status}
                                                />
                                            </td>

                                            <td className="px-3 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openApplication(
                                                            application,
                                                        )}
                                                    className="font-medium text-blue-700 hover:text-blue-900"
                                                >
                                                    View details
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                        </tbody>
                    </table>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-500">
                        {total === 0
                            ? "No results"
                            : `Showing ${(page - 1) * PAGE_SIZE + 1}–${
                                Math.min(
                                    page * PAGE_SIZE,
                                    total,
                                )
                            } of ${total}`}
                    </p>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            disabled={page <= 1 || loading}
                            onClick={() => setPage((current) => current - 1)}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <button
                            type="button"
                            disabled={page >= totalPages || loading}
                            onClick={() => setPage((current) => current + 1)}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {selected && (
                <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:items-center">
                    <div className="my-4 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
                        <div className="flex items-start justify-between border-b border-slate-100 p-5">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900">
                                    Registration details
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    {selected.school_name}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeApplication}
                                disabled={isBusy}
                                aria-label="Close registration details"
                                className="rounded-lg px-3 py-1 text-xl text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                            >
                                ×
                            </button>
                        </div>

                        <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5">
                            <StatusBadge status={selected.status} />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Detail
                                    label="School name"
                                    value={selected.school_name}
                                />

                                <Detail
                                    label="School email"
                                    value={selected.school_email}
                                />

                                <Detail
                                    label="School phone"
                                    value={selected.school_phone}
                                />

                                <Detail
                                    label="School address"
                                    value={selected.school_address}
                                />

                                <Detail
                                    label="City"
                                    value={selected.city}
                                />

                                <Detail
                                    label="State"
                                    value={selected.state}
                                />

                                <Detail
                                    label="Country"
                                    value={selected.country}
                                />

                                <Detail
                                    label="Education levels"
                                    value={(selected.education_levels ?? [])
                                        .join(", ")}
                                />

                                <Detail
                                    label="Proposed Admin"
                                    value={selected.admin_full_name}
                                />

                                <Detail
                                    label="Admin email"
                                    value={selected.admin_email}
                                />

                                <Detail
                                    label="Admin phone"
                                    value={selected.admin_phone}
                                />

                                <Detail
                                    label="Estimated students"
                                    value={selected.student_count}
                                />

                                <Detail
                                    label="Submitted"
                                    value={formatDate(selected.created_at)}
                                />

                                <Detail
                                    label="Provisioned school"
                                    value={selected.provisioned_school_id}
                                />
                            </div>

                            {selected.review_note && (
                                <Detail
                                    label="Review note"
                                    value={selected.review_note}
                                />
                            )}

                            {selected.rejection_reason && (
                                <Detail
                                    label="Rejection reason"
                                    value={selected.rejection_reason}
                                />
                            )}

                            {/* School provisioning */}
                            {selected.status === "approved" && (
                                <div className="space-y-4 border-t border-slate-100 pt-5">
                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-900">
                                            School provisioning
                                        </h3>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Provision the school and prepare its
                                            proposed Admin account.
                                        </p>
                                    </div>

                                    <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-sm text-slate-700">
                                                School
                                            </span>
                                            <StatusBadge
                                                status={selected
                                                        .provisioned_school_id
                                                    ? "provisioned"
                                                    : "not_provisioned"}
                                            />
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-sm text-slate-700">
                                                Admin account
                                            </span>
                                            <StatusBadge
                                                status={selected
                                                        .admin_auth_user_id
                                                    ? "created"
                                                    : "not_created"}
                                            />
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <span className="text-sm text-slate-700">
                                                Invitation
                                            </span>
                                            <StatusBadge
                                                status={selected
                                                    .admin_invitation_status ??
                                                    "not_sent"}
                                            />
                                        </div>

                                        {selected.provisioned_school_id && (
                                            <p className="break-all border-t border-slate-200 pt-3 text-xs text-slate-500">
                                                School ID:{" "}
                                                {selected.provisioned_school_id}
                                            </p>
                                        )}
                                    </div>

                                    {selected.provisioned_school_id &&
                                        selected.admin_auth_user_id &&
                                        selected.admin_invitation_status !== "sent" && (
                                            <div className="space-y-3 rounded-lg border border-blue-200 bg-blue-50/50 p-4">
                                                <div>
                                                    <h4 className="text-sm font-semibold text-slate-900">
                                                        Admin invitation link
                                                    </h4>
                                                    <p className="mt-1 text-xs leading-5 text-slate-600">
                                                        Generate a secure link for the existing Admin account. This does not send an email.
                                                        Share the link only with the proposed Admin. Generating another link may replace the previous one.
                                                    </p>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={handleGenerateInvitationLink}
                                                    disabled={linkGenerating || provisioning || reviewing}
                                                    className="w-full rounded-lg border border-[#08266F] bg-white px-4 py-2.5 text-sm font-medium text-[#08266F] transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {linkGenerating
                                                        ? "Generating invitation link..."
                                                        : selected.admin_invitation_status === "generated"
                                                            ? "Generate a New Invitation Link"
                                                            : "Generate Invitation Link"}
                                                </button>

                                                {invitationLink && (
                                                    <div className="space-y-2">
                                                        <label
                                                            htmlFor="admin-invitation-link"
                                                            className="block text-xs font-medium text-slate-700"
                                                        >
                                                            Secure invitation link
                                                        </label>
                                                        <textarea
                                                            id="admin-invitation-link"
                                                            readOnly
                                                            rows={3}
                                                            value={invitationLink}
                                                            className="w-full resize-y break-all rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700"
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={handleCopyInvitationLink}
                                                            className="rounded-lg bg-[#08266F] px-4 py-2 text-sm font-medium text-white hover:bg-[#061d56]"
                                                        >
                                                            Copy invitation link
                                                        </button>
                                                        {copyMessage && (
                                                            <p className="text-xs text-slate-600" role="status">
                                                                {copyMessage}
                                                            </p>
                                                        )}
                                                        <p className="text-xs leading-5 text-slate-500">
                                                            Link generated only; not emailed. Its validity follows the Supabase Auth email OTP expiration setting.
                                                        </p>
                                                    </div>
                                                )}

                                                {linkError && (
                                                    <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
                                                        {linkError}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                    {!selected.provisioned_school_id && (
                                        <button
                                            type="button"
                                            onClick={handleProvisionSchool}
                                            disabled={provisioning || reviewing}
                                            className="w-full rounded-lg bg-[#08266F] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#061d56] disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {provisioning
                                                ? "Provisioning school..."
                                                : "Provision School & Prepare Admin Account"}
                                        </button>
                                    )}

                                    {provisionSuccess && (
                                        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                                            {provisionSuccess}
                                        </div>
                                    )}

                                    {provisionError && (
                                        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                                            <p className="font-medium">
                                                Provisioning failed
                                            </p>

                                            <p className="mt-1">
                                                {provisionError}
                                            </p>

                                            <p className="mt-2 text-xs">
                                                You can retry after resolving
                                                the issue. Any Auth identity
                                                already created is retained by
                                                the Edge Function.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Registration review */}
                            {selected.status === "pending" && (
                                <div className="space-y-4 border-t border-slate-100 pt-5">
                                    <label
                                        htmlFor="registration-decision"
                                        className="block text-sm font-medium text-slate-700"
                                    >
                                        Review decision
                                    </label>

                                    <select
                                        id="registration-decision"
                                        value={decision}
                                        onChange={(event) => {
                                            setDecision(event.target.value);
                                            setReviewError("");
                                        }}
                                        className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
                                    >
                                        <option value="">
                                            Select a decision
                                        </option>

                                        <option value="approved">
                                            Approve registration
                                        </option>

                                        <option value="rejected">
                                            Reject registration
                                        </option>
                                    </select>

                                    {decision && (
                                        <div>
                                            <label
                                                htmlFor="registration-reason"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                {decision === "rejected"
                                                    ? "Rejection reason (required)"
                                                    : "Review note (optional)"}
                                            </label>

                                            <textarea
                                                id="registration-reason"
                                                rows="3"
                                                value={reason}
                                                onChange={(event) =>
                                                    setReason(
                                                        event.target.value,
                                                    )}
                                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
                                                placeholder="Add review information..."
                                            />
                                        </div>
                                    )}

                                    {reviewError && (
                                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                                            {reviewError}
                                        </p>
                                    )}

                                    <button
                                        type="button"
                                        onClick={submitReview}
                                        disabled={!decision || reviewing}
                                        className="w-full rounded-lg bg-[#08266F] px-4 py-3 text-sm font-medium text-white disabled:opacity-50"
                                    >
                                        {reviewing
                                            ? "Submitting review..."
                                            : "Submit review"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default SchoolRegistrations;
