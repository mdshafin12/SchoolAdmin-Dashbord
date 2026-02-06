import React from 'react';
import { useTheme } from '../context/ThemeContext';
import {
    User,
    Moon,
    Sun,
    Bell,
    Lock,
    LogOut,
    ChevronRight,
    Shield
} from 'lucide-react';

const Settings = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your account preferences and application settings</p>
            </div>

            {/* Appearance Section */}
            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <h2 className="font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                        <Moon size={20} className="text-purple-500" />
                        Appearance
                    </h2>
                </div>
                <div className="p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-slate-700 dark:text-slate-200 font-medium">Dark Mode</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Adjust the appearance of the application against light/dark backgrounds</p>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${theme === 'dark' ? 'bg-blue-600' : 'bg-slate-200'}`}
                        >
                            <span
                                className={`${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'} inline-block h-5 w-5 transform rounded-full bg-white transition-transform`}
                            />
                        </button>
                    </div>
                </div>
            </section>

            {/* Profile Section */}
            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <h2 className="font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                        <User size={20} className="text-blue-500" />
                        Profile Settings
                    </h2>
                </div>
                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
                            <input type="text" defaultValue="Admin User" className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
                            <input type="email" defaultValue="admin@school.com" className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none" />
                        </div>
                    </div>
                    <div className="pt-2">
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium">
                            Save Changes
                        </button>
                    </div>
                </div>
            </section>

            {/* Notifications Section */}
            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <h2 className="font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                        <Bell size={20} className="text-amber-500" />
                        Notifications
                    </h2>
                </div>
                <div className="p-6 space-y-4">
                    {['Email Notifications', 'Push Notifications', 'Weekly Reports'].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                            <span className="text-slate-700 dark:text-slate-200">{item}</span>
                            <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                                <input type="checkbox" name={`toggle-${idx}`} id={`toggle-${idx}`} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-blue-600 right-5 border-slate-300" />
                                <label htmlFor={`toggle-${idx}`} className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-300 cursor-pointer checked:bg-blue-600"></label>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Security */}
            <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
                <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <h2 className="font-semibold text-slate-800 dark:text-white flex items-center gap-2">
                        <Shield size={20} className="text-emerald-500" />
                        Security
                    </h2>
                </div>
                <div className="p-6">
                    <button className="flex items-center justify-between w-full p-3 border border-slate-200 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                        <div className="flex items-center gap-3">
                            <Lock size={18} className="text-slate-400" />
                            <span className="text-slate-700 dark:text-slate-200 font-medium">Change Password</span>
                        </div>
                        <ChevronRight size={18} className="text-slate-400" />
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Settings;
