

import { useCallback, useEffect, useState } from "react";

import { getDemoApplications, reviewDemoApplication, } from "../../services/platformApplicationService";

const PAGE_SIZE = 20;

const STATUS_OPTIONS = [
    { value: "all", label: "All applications" },
    { value: "pending", label: "Pending" },
    {
        value: "information_requested",
        label: "Information requested",
    },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
];

function formatDate(value) {
    if (!value) return "—";

    return new Intl.DateTimeFormat("en-NG", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(new Date(value));
}

function getStudentCount(application) {
    return (
        application.student_count ??
        application.estimated_student_count ??
        application.estimated_student_range ??
        "Not provided"
    );
}

function StatusBadge({ status }) {
    const styles = {
        pending: "bg-amber-50 text-amber-700",
        information_requested: "bg-blue-50 text-blue-700",
        approved: "bg-green-50 text-green-700",
        rejected: "bg-red-50 text-red-700",
    };

    const labels = {
        pending: "Pending",
        information_requested: "Information requested",
        approved: "Approved",
        rejected: "Rejected",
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

function DemoApplications() {
    const [applications, setApplications] = useState([]);
    const [total, setTotal] = useState(0);

    const [status, setStatus] = useState("all");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedApplication, setSelectedApplication] =
        useState(null);

    const [reviewDecision, setReviewDecision] = useState("");
    const [reviewReason, setReviewReason] = useState("");
    const [reviewing, setReviewing] = useState(false);
    const [reviewError, setReviewError] = useState("");

    const loadApplications = useCallback(async () => {
        try {
            const result = await getDemoApplications({
                status,
                search,
                page,
                pageSize: PAGE_SIZE,
            });

            setApplications(result.applications);
            setTotal(result.total);
            setError("");
        } catch (err) {
            console.error(
                "Unable to load demo applications:",
                err
            );

            setError(
                "Unable to load demo applications. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }, [status, search, page]);

    useEffect(() => {
        let active = true;

        async function load() {
            try {
                const result = await getDemoApplications({
                    status,
                    search,
                    page,
                    pageSize: PAGE_SIZE,
                });

                if (!active) return;

                setApplications(result.applications);
                setTotal(result.total);
                setError("");
            } catch (err) {
                console.error(
                    "Unable to load demo applications:",
                    err
                );

                if (active) {
                    setError(
                        "Unable to load demo applications. Please try again."
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        load();

        return () => {
            active = false;
        };
    }, [status, search, page]);

    const openApplication = (application) => {
        setSelectedApplication(application);
        setReviewDecision("");
        setReviewReason("");
        setReviewError("");
    };

    const closeApplication = () => {
        if (reviewing) return;

        setSelectedApplication(null);
        setReviewDecision("");
        setReviewReason("");
        setReviewError("");
    };

    const submitReview = async () => {
        if (!selectedApplication || !reviewDecision) {
            return;
        }

        const requiresReason = [
            "rejected",
            "information_requested",
        ].includes(reviewDecision);

        if (requiresReason && !reviewReason.trim()) {
            setReviewError(
                "Please provide a reason for this decision."
            );
            return;
        }

        setReviewing(true);
        setReviewError("");

        try {
            await reviewDemoApplication({
                applicationId: selectedApplication.id,
                decision: reviewDecision,
                reason: reviewReason,
            });

            setSelectedApplication(null);
            setReviewDecision("");
            setReviewReason("");

            await loadApplications();
        } catch (err) {
            console.error(
                "Unable to review demo application:",
                err
            );

            setReviewError(
                err.message ||
                "Unable to complete this review. Please try again."
            );
        } finally {
            setReviewing(false);
        }
    };

    const totalPages = Math.max(
        1,
        Math.ceil(total / PAGE_SIZE)
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-slate-900">
                    Demo Applications
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                    Review and manage schools requesting access
                    to the iSchool.ng demo.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">
                        Applications found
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
                        value={search}
                        onChange={(event) => {
                            setSearch(event.target.value);
                            setPage(1);
                        }}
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
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                                <th className="px-3 py-3 font-medium">
                                    School
                                </th>
                                <th className="px-3 py-3 font-medium">
                                    Applicant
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
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-3 py-10 text-center text-slate-500"
                                    >
                                        Loading applications...
                                    </td>
                                </tr>
                            ) : applications.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan="6"
                                        className="px-3 py-10 text-center text-slate-500"
                                    >
                                        No demo applications found.
                                    </td>
                                </tr>
                            ) : (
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
                                                {application.applicant_name}
                                            </p>

                                            <p className="mt-1 text-xs text-slate-500">
                                                {application.phone}
                                            </p>
                                        </td>

                                        <td className="px-3 py-4 text-slate-600">
                                            {getStudentCount(application)}
                                        </td>

                                        <td className="px-3 py-4 text-slate-600">
                                            {formatDate(application.created_at)}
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
                                                    openApplication(application)
                                                }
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

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <p className="text-xs text-slate-500">
                        {total === 0
                            ? "No results"
                            : `Showing ${((page - 1) * PAGE_SIZE) + 1}–${Math.min(page * PAGE_SIZE, total)} of ${total}`}
                    </p>

                    <div className="flex gap-2">
                        <button
                            type="button"
                            disabled={page <= 1 || loading}
                            onClick={() => setPage((current) => current - 1)}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <button
                            type="button"
                            disabled={page >= totalPages || loading}
                            onClick={() => setPage((current) => current + 1)}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {selectedApplication && (
                <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/50 p-4 sm:items-center">
                    <div className="my-4 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
                        <div className="flex items-start justify-between border-b border-slate-100 p-5">
                            <div>
                                <h2 className="text-lg font-semibold text-slate-900">
                                    Application details
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    {selectedApplication.school_name}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeApplication}
                                disabled={reviewing}
                                aria-label="Close application details"
                                className="rounded-lg px-3 py-1 text-xl text-slate-500 hover:bg-slate-100 disabled:opacity-40"
                            >
                                ×
                            </button>
                        </div>

                        <div className="max-h-[65vh] space-y-5 overflow-y-auto p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <StatusBadge
                                    status={selectedApplication.status}
                                />

                                <span className="text-xs text-slate-500">
                                    Submitted {formatDate(selectedApplication.created_at)}
                                </span>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <Detail
                                    label="School name"
                                    value={selectedApplication.school_name}
                                />

                                <Detail
                                    label="School type"
                                    value={selectedApplication.school_type}
                                />

                                <Detail
                                    label="School email"
                                    value={selectedApplication.school_email}
                                />

                                <Detail
                                    label="School location"
                                    value={`${selectedApplication.city || "—"}, ${selectedApplication.state || "—"}`}
                                />

                                <Detail
                                    label="Applicant name"
                                    value={selectedApplication.applicant_name}
                                />

                                <Detail
                                    label="Applicant phone"
                                    value={selectedApplication.phone}
                                />

                                <Detail
                                    label="Proposed Admin"
                                    value={selectedApplication.proposed_admin_full_name}
                                />

                                <Detail
                                    label="Proposed Admin email"
                                    value={selectedApplication.proposed_admin_email}
                                />

                                <Detail
                                    label="Proposed Admin phone"
                                    value={selectedApplication.proposed_admin_phone}
                                />

                                <Detail
                                    label="Estimated students"
                                    value={getStudentCount(selectedApplication)}
                                />

                                <Detail
                                    label="Education levels"
                                    value={(selectedApplication.education_levels ?? []).join(", ") || "—"}
                                />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-slate-800">
                                    Additional information
                                </h3>

                                <p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">
                                    {selectedApplication.additional_information || "No additional information provided."}
                                </p>
                            </div>

                            {selectedApplication.review_note && (
                                <Detail
                                    label="Previous review note"
                                    value={selectedApplication.review_note}
                                />
                            )}

                            {selectedApplication.rejection_reason && (
                                <Detail
                                    label="Rejection reason"
                                    value={selectedApplication.rejection_reason}
                                />
                            )}

                            {[
                                "pending",
                                "information_requested",
                            ].includes(selectedApplication.status) && (
                                <div className="space-y-4 border-t border-slate-100 pt-5">
                                    <div>
                                        <label
                                            htmlFor="review-decision"
                                            className="mb-2 block text-sm font-medium text-slate-700"
                                        >
                                            Review decision
                                        </label>

                                        <select
                                            id="review-decision"
                                            value={reviewDecision}
                                            onChange={(event) => {
                                                setReviewDecision(event.target.value);
                                                setReviewError("");
                                            }}
                                            className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                                        >
                                            <option value="">
                                                Select a decision
                                            </option>
                                            <option value="approved">
                                                Approve demo request
                                            </option>
                                            <option value="rejected">
                                                Reject application
                                            </option>
                                            <option value="information_requested">
                                                Request more information
                                            </option>
                                        </select>
                                    </div>

                                    {reviewDecision && (
                                        <div>
                                            <label
                                                htmlFor="review-reason"
                                                className="mb-2 block text-sm font-medium text-slate-700"
                                            >
                                                {reviewDecision === "approved"
                                                    ? "Review note (optional)"
                                                    : "Reason (required)"}
                                            </label>

                                            <textarea
                                                id="review-reason"
                                                rows="3"
                                                value={reviewReason}
                                                onChange={(event) =>
                                                    setReviewReason(event.target.value)
                                                }
                                                placeholder={
                                                    reviewDecision === "approved"
                                                        ? "Add an optional review note..."
                                                        : "Explain the reason for this decision..."
                                                }
                                                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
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
                                        disabled={!reviewDecision || reviewing}
                                        className="w-full rounded-lg bg-[#08266F] px-4 py-3 text-sm font-medium text-white hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-50"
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

export default DemoApplications;
