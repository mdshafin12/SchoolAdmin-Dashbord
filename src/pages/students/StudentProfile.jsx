import React from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // useParams to get ID
import { ArrowLeft, User, Phone, Mail, MapPin, Calendar, Book, Droplet } from 'lucide-react';
import { mockStudents } from '../../mock/studentsData';

const StudentProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Find student (mock)
    const student = mockStudents.find(s => s.id === parseInt(id)) || mockStudents[0]; // Fallback to first if not found/mock

    if (!student) return <div>Student not found</div>;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/students')} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                    <ArrowLeft size={24} className="text-slate-600" />
                </button>
                <h1 className="text-2xl font-bold text-slate-800">Student Profile</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Profile Card */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 text-center">
                        <div className="w-32 h-32 mx-auto rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-4xl font-bold mb-4">
                            {student.name.charAt(0)}
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">{student.name}</h2>
                        <p className="text-slate-500">Student ID: #{student.id}</p>
                        <div className="mt-4 flex justify-center gap-2">
                            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full font-medium">Class {student.class} - {student.section}</span>
                            <span className={`px-3 py-1 text-sm rounded-full font-medium ${student.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>{student.status}</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">Academic Info</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Roll No:</span>
                                <span className="text-slate-700 font-medium">{student.roll}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Section:</span>
                                <span className="text-slate-700 font-medium">{student.section}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500 text-sm">Admission Date:</span>
                                <span className="text-slate-700 font-medium">01 Jan 2024</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Detailed Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* General Information */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-semibold text-lg text-slate-800 mb-4 flex items-center gap-2">
                            <User size={20} className="text-blue-500" /> General Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">First Name</label>
                                <p className="text-slate-700 font-medium text-base">{student.name.split(' ')[0]}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Last Name</label>
                                <p className="text-slate-700 font-medium text-base">{student.name.split(' ').slice(1).join(' ')}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Date of Birth</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Calendar size={16} className="text-slate-400" />
                                    12 May 2010
                                </div>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Blood Group</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Droplet size={16} className="text-red-400" />
                                    O+
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Parent Information */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                        <h3 className="font-semibold text-lg text-slate-800 mb-4 flex items-center gap-2">
                            <User size={20} className="text-purple-500" /> Guardian Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Father Name</label>
                                <p className="text-slate-700 font-medium text-base">{student.parent}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Mother Name</label>
                                <p className="text-slate-700 font-medium text-base">Mrs. {student.parent.split(' ').pop()}</p>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Phone</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Phone size={16} className="text-slate-400" />
                                    {student.phone}
                                </div>
                            </div>
                            <div>
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Email</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <Mail size={16} className="text-slate-400" />
                                    parent@example.com
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-slate-500 text-xs uppercase mb-1 block">Address</label>
                                <div className="flex items-center gap-2 text-slate-700 font-medium">
                                    <MapPin size={16} className="text-slate-400" />
                                    123 School Lane, Education City
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
