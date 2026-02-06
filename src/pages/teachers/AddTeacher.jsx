import React, { useState } from 'react';
import { Save, X, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddTeacher = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', phone: '',
        subject: '', qualification: '', experience: '',
        salary: '', joiningDate: '', address: '',
        gender: 'Male', image: null
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Teacher Data:', formData);
        alert('Teacher added successfully (Mock)');
        navigate('/teachers');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-800">Add New Teacher</h1>
                <button onClick={() => navigate('/teachers')} className="text-slate-500 hover:text-slate-700">
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">

                {/* Personal Details */}
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-3 flex justify-center mb-4">
                            <div className="w-32 h-32 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 relative">
                                <Upload size={24} className="text-slate-400" />
                                <span className="text-xs text-slate-400 mt-2">Upload Photo</span>
                                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">First Name *</label>
                            <input type="text" name="firstName" required className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Last Name *</label>
                            <input type="text" name="lastName" required className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Gender *</label>
                            <select name="gender" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} >
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                            <input type="email" name="email" required className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                            <input type="tel" name="phone" required className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                            <input type="text" name="address" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                    </div>
                </div>

                {/* Professional Details */}
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Professional Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Subject Specialization *</label>
                            <input type="text" name="subject" required className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} placeholder="e.g. Mathematics, Physics" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Qualification</label>
                            <input type="text" name="qualification" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} placeholder="e.g. MSc in Physics" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years)</label>
                            <input type="number" name="experience" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Joining Date</label>
                            <input type="date" name="joiningDate" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Monthly Salary</label>
                            <input type="text" name="salary" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={handleChange} placeholder="$" />
                        </div>
                    </div>
                </div>

                <div className="p-6 bg-slate-50 flex justify-end gap-3">
                    <button type="button" onClick={() => navigate('/teachers')} className="px-6 py-2 border border-slate-200 rounded-lg text-slate-600 hover:bg-white hover:border-slate-300 transition-colors">
                        Cancel
                    </button>
                    <button type="submit" className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors shadow-sm">
                        <Save size={18} />
                        <span>Save Teacher</span>
                    </button>
                </div>

            </form>
        </div>
    );
};

export default AddTeacher;
