
import { Navigate, Outlet, useLocation, } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function ProtectedRoute() {
    const {  user, loading, accessLoading, accessError, refreshAccess, } = useAuth();

    const location = useLocation();

    // Wait for authentication and permission verification.
    if (loading || (user && accessLoading)) {
        return (
            <div
                className="flex min-h-screen items-center justify-center bg-[#F5F7FB]"
                role="status"
                aria-live="polite"
            >
                <div className="text-center">
                    <div
                        className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-[#08266F] border-t-transparent"
                        aria-hidden="true"
                    />

                    <p className="text-sm text-[#64748B]">
                        Verifying your access...
                    </p>
                </div>
            </div>
        );
    }
        // Redirect unauthenticated users to the public login.
    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location }}
            />
        );
    }

    // Never render protected content when access verification fails.
    if (accessError) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F5F7FB] px-4">
                <div
                    className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-8 text-center"
                    role="alert"
                >
                    <h1 className="mb-2 text-lg font-semibold text-[#1E293B]">
                        Unable to verify your access
                    </h1>

                    <p className="mb-6 text-sm text-[#64748B]">
                        We couldn't retrieve your account permissions.
                        Please check your connection and try again.
                    </p>

                    <button
                        type="button"
                        onClick={refreshAccess}
                        className="rounded-lg bg-[#08266F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#061E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08266F]"
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
