import { Link, useNavigate } from "react-router-dom";
import { FiLink2, FiLogOut } from "react-icons/fi";

const DashboardNavbar = () => {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    };

    return (
        <header className="bg-white border-b border-slate-200">
            <nav className="max-w-7xl mx-auto px-6 h-18 py-4 flex items-center justify-between">

                <Link
                    to="/dashboard"
                    className="flex items-center gap-2.5"
                >
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                        <FiLink2 size={24} />
                    </div>

                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        Snap<span className="text-indigo-600">Link</span>
                    </span>
                </Link>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition-colors"
                >
                    <FiLogOut size={18} />
                    Logout
                </button>

            </nav>
        </header>
    );
};

export default DashboardNavbar;