import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Phone, Mail, MapPin, Calendar, Book, DollarSign, Briefcase, Award } from 'lucide-react';
import { mockTeachers } from '../../mock/teachersData';

const TeacherProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const teacher = mockTeachers.find(t => t.id === parseInt(id)) || mockTeachers[0];

    if (!teacher) return <div>Teacher not found</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/teachers')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <ArrowLeft size={24} className="text-slate-600" />
                </button>
                <h1 className="text-2xl font-bold text-slate-800">Teacher Profile</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                        <div className="w-32 h-32 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-4xl font-bold mb-4">
                            {teacher.name.charAt(0)}
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">{teacher.name}</h2>
                        <p className="text-slate-500">{teacher.subject} Teacher</p>
                        <div className="mt-4 flex justify-center gap-2">
                            <span className={`px-3 py-1 text-sm rounded-full font-medium ${teacher.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>{teacher.status}</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">Work Info</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Experience:</span>
                                <span className="text-slate-700 font-medium">8 Years</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Joining Date:</span>
                                <span className="text-slate-700 font-medium">15 Aug 2018</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Salary:</span>
                                <span className="text-slate-700 font-medium">{teacher.salary}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Detailed Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* General */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-semibold text-lg text-slate-800 mb-4 flex items-center gap-2">
                            <User size={20} className="text-blue-500" /> Personal Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Full Name</label>
                                <p className="text-slate-700 font-medium text-base">{teacher.name}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Email</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Mail size={16} className="text-slate-400" />
                                    {teacher.email}
                                </div>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Phone</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Phone size={16} className="text-slate-400" />
                                    {teacher.phone}
                                </div>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Address</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <MapPin size={16} className="text-slate-400" />
                                    456 Faculty Road, Education City
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Professional */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-semibold text-lg text-slate-800 mb-4 flex items-center gap-2">
                            <Briefcase size={20} className="text-purple-500" /> Professional Details
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Subject</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Book size={16} className="text-slate-400" />
                                    {teacher.subject}
                                </div>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Qualification</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Award size={16} className="text-slate-400" />
                                    MSc, B.Ed
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TeacherProfile;
