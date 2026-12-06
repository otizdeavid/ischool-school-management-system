


import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../../context/useAuth";

function PlatformRoleRoute({ requiredRole }) {
    const { platformRoles } = useAuth();

    const hasRequiredRole = platformRoles.some(
        (role) => role.slug === requiredRole
    );

    if (!hasRequiredRole) {
        return <Navigate to="/access-denied" replace />;
    }

    return <Outlet />;
}

export default PlatformRoleRoute;
