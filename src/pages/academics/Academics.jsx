import React, { useState } from 'react';
import {
    BookOpen,
    Calendar,
    Users,
    Clock,
    Plus,
    Search,
    Filter,
    MoreVertical,
    Book
} from 'lucide-react';
import { mockClasses, mockSubjects, mockRoutine } from '../../mock/academicsData';

const Academics = () => {
    const [activeTab, setActiveTab] = useState('classes');

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Academic Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Manage classes, subjects, and timetables</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                        <Plus size={20} />
                        <span className="hidden sm:inline">Add New</span>
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200 dark:border-slate-700">
                <nav className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('classes')}
                        className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'classes' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                    >
                        Classes & Sections
                    </button>
                    <button
                        onClick={() => setActiveTab('subjects')}
                        className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'subjects' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                    >
                        Subjects
                    </button>
                    <button
                        onClick={() => setActiveTab('routine')}
                        className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${activeTab === 'routine' ? 'border-blue-500 text-blue-600 dark:text-blue-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                    >
                        Class Routine
                    </button>
                </nav>
            </div>

            {/* Content */}
            <div className="min-h-[400px]">
                {activeTab === 'classes' && <ClassesView />}
                {activeTab === 'subjects' && <SubjectsView />}
                {activeTab === 'routine' && <RoutineView />}
            </div>
        </div>
    );
};

const ClassesView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockClasses.map((cls) => (
            <div key={cls.id} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                            <Users size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-white text-lg">{cls.name}</h3>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Section {cls.section}</p>
                        </div>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <MoreVertical size={20} />
                    </button>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Class Teacher</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">{cls.classTeacher}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Total Students</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">{cls.totalStudents}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Room No</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">{cls.room}</span>
                    </div>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex gap-2">
                    <button className="flex-1 py-2 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 rounded-lg font-medium transition-colors">
                        View Students
                    </button>
                    <button className="flex-1 py-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg font-medium transition-colors">
                        Edit
                    </button>
                </div>
            </div>
        ))}
    </div>
);

const SubjectsView = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50/50 dark:bg-slate-700/30">
            <h3 className="font-bold text-slate-700 dark:text-slate-200">All Subjects</h3>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input type="text" placeholder="Search subjects..." className="pl-9 pr-4 py-1.5 text-sm border border-slate-200 dark:border-slate-600 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 placeholder:text-slate-400 w-64" />
            </div>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 text-sm uppercase tracking-wider">
                        <th className="px-6 py-4 font-semibold">Subject Name</th>
                        <th className="px-6 py-4 font-semibold">Code</th>
                        <th className="px-6 py-4 font-semibold">Type</th>
                        <th className="px-6 py-4 font-semibold">Classes</th>
                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {mockSubjects.map((subject) => (
                        <tr key={subject.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                                        <BookOpen size={16} />
                                    </div>
                                    <span className="font-medium text-slate-800 dark:text-slate-200">{subject.name}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-mono text-sm">{subject.code}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${subject.type === 'Core' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                                    subject.type === 'Lab' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' :
                                        'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                                    }`}>
                                    {subject.type}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-600 dark:text-slate-400">
                                {subject.classes.map(c => <span key={c} className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-xs mr-1">Class {c}</span>)}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                    <MoreVertical size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const RoutineView = () => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <h3 className="font-bold text-slate-700 dark:text-slate-200">Class Routine</h3>
                <select className="bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-200">
                    <option>Class 10 - Section A</option>
                    <option>Class 9 - Section A</option>
                    <option>Class 8 - Section A</option>
                </select>
            </div>
            <button className="flex items-center gap-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium">
                <Calendar size={18} />
                <span>Download PDF</span>
            </button>
        </div>
        <div className="overflow-x-auto">
            <div className="min-w-[800px]">
                {/* Header Row */}
                <div className="grid grid-cols-7 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center border-r border-slate-200 dark:border-slate-700">Day / Time</div>
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center border-r border-slate-200 dark:border-slate-700">09:00 - 09:45</div>
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center border-r border-slate-200 dark:border-slate-700">09:45 - 10:30</div>
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center border-r border-slate-200 dark:border-slate-700">10:30 - 11:15</div>
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center border-r border-slate-200 dark:border-slate-700">11:15 - 12:00</div>
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center border-r border-slate-200 dark:border-slate-700 bg-amber-50 dark:bg-amber-900/10">12:00 - 12:45</div>
                    <div className="p-4 font-semibold text-slate-600 dark:text-slate-400 text-center">12:45 - 01:30</div>
                </div>

                {/* Days Rows */}
                {mockRoutine.map((day, index) => (
                    <div key={index} className="grid grid-cols-7 border-b border-slate-100 dark:border-slate-700 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors">
                        <div className="p-4 font-medium text-slate-800 dark:text-slate-200 flex items-center justify-center border-r border-slate-200 dark:border-slate-700 bg-slate-50/30 dark:bg-slate-800/30">
                            {day.day}
                        </div>
                        {day.periods.map((period, pIndex) => (
                            <div key={pIndex} className={`p-3 border-r border-slate-200 dark:border-slate-700 flex flex-col justify-center items-center text-center relative pointer-events-none ${period.subject === 'Break' ? 'bg-amber-50/50 dark:bg-amber-900/10' : ''}`}>
                                {period.subject === 'Break' ? (
                                    <span className="text-amber-600 dark:text-amber-500 font-bold text-sm transform -rotate-12 opacity-50 absolute">BREAK</span>
                                ) : (
                                    <>
                                        <div className="font-semibold text-slate-700 dark:text-slate-200 text-sm">{period.subject}</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{period.teacher}</div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    </div>
);

export default Academics;
