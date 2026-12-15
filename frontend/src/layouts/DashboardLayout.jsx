import { Outlet } from "react-router-dom";
import DashboardNavbar from "../components/DashboardNavbar.jsx";

const DashboardLayout = () => {

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">

            <DashboardNavbar />

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="py-6 text-center text-xs text-slate-400">
                &copy; {new Date().getFullYear()} SnapLink.
                All rights reserved.
            </footer>

        </div>
    );
};

export default DashboardLayout;