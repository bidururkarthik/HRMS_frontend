import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Briefcase, LogOut, X } from 'lucide-react';

const Navbar = ({ isOpen, onClose }) => {
    const { logout, user } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path
        ? 'text-purple-600 bg-purple-50 border-r-4 border-purple-600'
        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50';

    return (
        <nav className={`
            fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 
            transform transition-transform duration-300 ease-in-out md:translate-x-0
            ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
            <div className="h-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-purple-600">HRMS</h1>
                        <p className="text-sm text-slate-500 mt-1">{user?.orgName || 'Organization'}</p>
                    </div>
                    <button onClick={onClose} className="md:hidden p-2 text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex flex-col gap-2 flex-1">
                    <Link
                        to="/"
                        onClick={() => onClose && onClose()}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${isActive('/')}`}
                    >
                        <LayoutDashboard size={20} />
                        <span className="font-medium">Dashboard</span>
                    </Link>
                    <Link
                        to="/employees"
                        onClick={() => onClose && onClose()}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${isActive('/employees')}`}
                    >
                        <Users size={20} />
                        <span className="font-medium">Employees</span>
                    </Link>
                    <Link
                        to="/teams"
                        onClick={() => onClose && onClose()}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${isActive('/teams')}`}
                    >
                        <Briefcase size={20} />
                        <span className="font-medium">Teams</span>
                    </Link>
                </div>

                <button
                    onClick={logout}
                    className="flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 mt-auto w-full"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
