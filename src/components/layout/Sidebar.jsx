import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    GraduationCap,
    School,
    Briefcase,
    DollarSign,
    BarChart3,
    Settings,
    HelpCircle,
    LogOut,
    Menu,
    X,
    UserCog
} from 'lucide-react';
import clsx from 'clsx';

const Sidebar = ({ isOpen, toggleSidebar, isMobile }) => {
    const navItems = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Students', path: '/students', icon: GraduationCap },
        { name: 'Teachers', path: '/teachers', icon: Users },
        { name: 'Staff', path: '/staff', icon: Briefcase },
        { name: 'Academics', path: '/academics', icon: School },
        { name: 'Finance', path: '/finance', icon: DollarSign },
        { name: 'Analytics', path: '/analytics', icon: BarChart3 },
        { name: 'Users & Roles', path: '/users', icon: UserCog },
        { name: 'Settings', path: '/settings', icon: Settings },
        { name: 'Help', path: '/help', icon: HelpCircle },
    ];

    return (
        <aside className={clsx(
            "fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 bg-slate-900 border-r border-slate-800 text-white shadow-xl",
            isMobile
                ? (isOpen ? "translate-x-0 w-64" : "-translate-x-full w-64")
                : (isOpen ? "w-64 relative" : "w-20 relative")
        )}>
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-800 h-16">
                {(isOpen || isMobile) ? (
                    <div className="flex items-center gap-2">
                        <School className="text-blue-500" size={28} />
                        <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                            SchoolAdmin
                        </h1>
                    </div>
                ) : (
                    <School className="text-blue-500 mx-auto" size={28} />
                )}

                {/* Close button for Mobile only */}
                {isMobile && (
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={20} />
                    </button>
                )}

                {/* Collapse button for Desktop */}
                {!isMobile && (
                    <button
                        onClick={toggleSidebar}
                        className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                )}
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 overflow-y-auto py-4 scrollbar-thin scrollbar-thumb-slate-700">
                <ul className="space-y-1 px-3">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <NavLink
                                to={item.path}
                                onClick={() => isMobile && toggleSidebar()} // Auto-close on mobile nav
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group relative",
                                    isActive
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white",
                                    (!isOpen && !isMobile) && "justify-center"
                                )}
                            >
                                <item.icon size={22} className={clsx("min-w-[22px]", (!isOpen && !isMobile) && "mx-auto")} />

                                {(isOpen || isMobile) ? (
                                    <span className="font-medium text-sm">{item.name}</span>
                                ) : (
                                    // Tooltip for collapsed state (Desktop only)
                                    <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity border border-slate-700">
                                        {item.name}
                                    </div>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Footer / User Profile */}
            <div className="p-4 border-t border-slate-800">
                <button className={clsx(
                    "flex items-center gap-3 w-full px-3 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors",
                    (!isOpen && !isMobile) && "justify-center"
                )}>
                    <LogOut size={22} />
                    {(isOpen || isMobile) && <span className="font-medium text-sm">Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
