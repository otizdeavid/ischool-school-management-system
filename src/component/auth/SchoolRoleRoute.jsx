import { Navigate, Outlet, useParams } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

function SchoolRoleRoute({ allowedRoles }) {
    const { schoolId } = useParams();

    const { schoolMemberships } = useAuth();

    const membership = schoolMemberships.find(
        (item) =>
            item.school_id === schoolId &&
            item.status === "active" &&
            item.school?.status === "active"
    );

    if (!membership) {
        return <Navigate to="/access-denied" replace />;
    }

    if (
        allowedRoles &&
        !membership.roles.some(
            (role) => allowedRoles.includes(role.slug)
        )
    ) {
        return <Navigate to="/access-denied" replace />;
    }

    return <Outlet />;
}

export default SchoolRoleRoute;
