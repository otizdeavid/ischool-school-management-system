import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "../component/auth/ProtectedRoute";
import PlatformRoleRoute from "../component/auth/PlatformRoleRoute";
import SchoolRoleRoute from "../component/auth/SchoolRoleRoute";

// Keep route guards eager; load page and layout code only when its route is visited.
const LandingPage = lazy(() => import("../pages/LandingPage"));
const RequestDemo = lazy(() => import("../pages/RequestDemo"));
const GetStarted = lazy(() => import("../pages/GetStarted"));
const SchoolLogin = lazy(() => import("../pages/SchoolLogin"));
const PlatformLogin = lazy(() => import("../pages/PlatformLogin"));
const AccessDenied = lazy(() => import("../pages/AccessDenied"));
const AcceptAdminInvite = lazy(() => import("../pages/AcceptAdminInvite"));

const DashboardLayout = lazy(() => import("../layouts/DashBoardLayout"));
const Dashboard = lazy(() => import("../pages/DashBoard"));
const PlatformLayout = lazy(() => import("../layouts/PlatformLayout"));
const PlatformOverview = lazy(() => import("../pages/platform/PlatformOverview"));
const DemoApplications = lazy(() => import("../pages/platform/DemoApplications"));
const SchoolRegistrations = lazy(() => import("../pages/platform/SchoolRegistrations"));

function RouteLoading() {
    return (
        <main
            className="flex min-h-screen items-center justify-center bg-[#F5F7FB] px-4"
            role="status"
            aria-live="polite"
            aria-label="Loading page"
        >
            <div className="flex flex-col items-center gap-3 text-center">
                <span className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-[#08266F]" />
                <p className="text-sm font-medium text-slate-600">Loading KlassNova...</p>
            </div>
        </main>
    );
}

function AppRoutes() {
    return (
        <Suspense fallback={<RouteLoading />}>
            <Routes>
                {/* Public website */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/request-demo" element={<RequestDemo />} />
                <Route path="/get-started" element={<GetStarted />} />
                <Route path="/login" element={<SchoolLogin />} />
                <Route path="/platform/login" element={<PlatformLogin />} />
                <Route path="/access-denied" element={<AccessDenied />} />
                <Route path="/accept-admin-invite" element={<AcceptAdminInvite />} />

                {/* Protected environments */}
                <Route element={<ProtectedRoute />}>
                    {/* AulaForge platform administration */}
                    <Route element={<PlatformRoleRoute requiredRole="super_admin" />}>
                        <Route path="/platform" element={<PlatformLayout />}>
                            <Route index element={<PlatformOverview />} />
                            <Route path="demo-applications" element={<DemoApplications />} />
                            <Route path="school-registrations" element={<SchoolRegistrations />} />
                        </Route>
                    </Route>

                    {/* School administration */}
                    <Route
                        path="/school/:schoolId"
                        element={<SchoolRoleRoute allowedRoles={["admin"]} />}
                    >
                        <Route element={<DashboardLayout />}>
                            <Route index element={<Dashboard />} />
                        </Route>
                    </Route>
                </Route>

                {/* Retired legacy dashboard URL */}
                <Route path="/dashboard" element={<Navigate to="/" replace />} />

                {/* Unknown routes */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Suspense>
    );
}

export default AppRoutes;
