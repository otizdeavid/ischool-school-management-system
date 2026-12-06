import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../component/layout/Sidebar";
import Header from "../component/layout/Header";

function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="flex min-h-screen bg-[#F5F7FB]">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />

            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                <Header
                    onMenuClick={() => setIsSidebarOpen(true)}
                />

                <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>

                <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center text-xs text-slate-400 sm:px-6">
                    © {new Date().getFullYear()} iSchool.ng. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
export default DashboardLayout;
