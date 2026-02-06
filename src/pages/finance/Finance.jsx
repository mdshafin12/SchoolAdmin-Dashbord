import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, CreditCard, Plus } from 'lucide-react';
import { mockFinance } from '../../mock/financeData';

const Finance = () => {
    const [activeTab, setActiveTab] = useState('income');
    const [data, setData] = useState(mockFinance);

    const totalIncome = data.income.reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpense = data.expenses.reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-800">Financial Management</h1>
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors">
                    <Plus size={20} />
                    <span>Add Transaction</span>
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-slate-500 text-sm font-medium">Total Income</h3>
                        <div className="p-2 bg-green-100 rounded-lg text-green-600"><TrendingUp size={20} /></div>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">${totalIncome}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-slate-500 text-sm font-medium">Total Expenses</h3>
                        <div className="p-2 bg-red-100 rounded-lg text-red-600"><TrendingDown size={20} /></div>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">${totalExpense}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-slate-500 text-sm font-medium">Net Balance</h3>
                        <div className="p-2 bg-blue-100 rounded-lg text-blue-600"><CreditCard size={20} /></div>
                    </div>
                    <p className="text-2xl font-bold text-slate-800">${totalIncome - totalExpense}</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="flex border-b border-slate-200">
                    <button
                        onClick={() => setActiveTab('income')}
                        className={`px-6 py-4 font-medium text-sm transition-colors ${activeTab === 'income' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Income History
                    </button>
                    <button
                        onClick={() => setActiveTab('expenses')}
                        className={`px-6 py-4 font-medium text-sm transition-colors ${activeTab === 'expenses' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Expense History
                    </button>
                </div>

                <div className="p-6">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-slate-500 text-sm border-b border-slate-100">
                                <th className="py-3 font-medium">Title</th>
                                <th className="py-3 font-medium">Category</th>
                                <th className="py-3 font-medium">Date</th>
                                <th className="py-3 font-medium text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data[activeTab].map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50">
                                    <td className="py-3 font-medium text-slate-800">{item.title}</td>
                                    <td className="py-3 text-slate-600">
                                        <span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600">{item.category}</span>
                                    </td>
                                    <td className="py-3 text-slate-600 text-sm">{item.date}</td>
                                    <td className={`py-3 font-bold text-right ${activeTab === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                        {activeTab === 'income' ? '+' : '-'}${item.amount}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Finance;
