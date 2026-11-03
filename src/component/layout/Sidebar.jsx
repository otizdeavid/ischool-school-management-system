import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <div className="w-64 min-h-screen bg-slate-900 text-white">
            <div className="p-6">
                <h1 className="text-xl font-bold">
                    SchoolMS
                </h1>
            </div>

            <nav className="px-4">
                <NavLink
                    to="/dashboard"
                    className="block rounded-lg px-4 py-3 hover:bg-slate-800"
                >
                    Dashboard
                </NavLink>
            </nav>
        </div>
    )
}

export default Sidebar;