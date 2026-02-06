import React from 'react';
import {
    Users,
    GraduationCap,
    DollarSign,
    CreditCard,
    TrendingUp,
    TrendingDown
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell
} from 'recharts';

const Dashboard = () => {
    // Mock Data for Stats
    const stats = [
        { title: 'Total Students', value: '3,450', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-100', change: '+5%' },
        { title: 'Total Teachers', value: '180', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-100', change: '+2%' },
        { title: 'Total Income', value: '$125,000', icon: DollarSign, color: 'text-purple-600', bg: 'bg-purple-100', change: '+12%' },
        { title: 'Total Expenses', value: '$45,000', icon: CreditCard, color: 'text-red-600', bg: 'bg-red-100', change: '-3%' },
    ];

    // Mock Data for Charts
    const financeData = [
        { name: 'Jan', Income: 4000, Expense: 2400 },
        { name: 'Feb', Income: 3000, Expense: 1398 },
        { name: 'Mar', Income: 2000, Expense: 9800 },
        { name: 'Apr', Income: 2780, Expense: 3908 },
        { name: 'May', Income: 1890, Expense: 4800 },
        { name: 'Jun', Income: 2390, Expense: 3800 },
        { name: 'Jul', Income: 3490, Expense: 4300 },
    ];

    const studentData = [
        { name: 'Class 1-5', value: 400, color: '#3B82F6' },
        { name: 'Class 6-8', value: 300, color: '#10B981' },
        { name: 'Class 9-10', value: 300, color: '#F59E0B' },
        { name: 'Class 11-12', value: 200, color: '#6366F1' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard Overview</h1>
                <div className="flex gap-2">
                    <select className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-200">
                        <option>This Month</option>
                        <option>Last Month</option>
                        <option>This Year</option>
                    </select>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg ${stat.bg}`}>
                                <stat.icon className={stat.color} size={24} />
                            </div>
                            <span className={`text-xs font-medium px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {stat.change}
                            </span>
                        </div>
                        <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.title}</h3>
                        <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Income vs Expense Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Financial Overview</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={financeData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.3} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                                    itemStyle={{ color: '#1e293b' }}
                                />
                                <Legend iconType="circle" />
                                <Bar dataKey="Income" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Expense" fill="#EF4444" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Student Distribution */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Students by Class</h3>
                    <div className="h-80 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={studentData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {studentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend verticalAlign="bottom" height={36} formatter={(value) => <span style={{ color: '#94a3b8' }}>{value}</span>} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
