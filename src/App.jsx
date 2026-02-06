import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import StudentList from './pages/students/StudentList';
import AddStudent from './pages/students/AddStudent';
import StudentProfile from './pages/students/StudentProfile';
import TeacherList from './pages/teachers/TeacherList';
import AddTeacher from './pages/teachers/AddTeacher';
import TeacherProfile from './pages/teachers/TeacherProfile';
import StaffList from './pages/staff/StaffList';
import AddStaff from './pages/staff/AddStaff';
import Finance from './pages/finance/Finance';
import Academics from './pages/academics/Academics';
import Analytics from './pages/analytics/Analytics';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Login from './pages/Login';

import { ThemeProvider } from './context/ThemeContext';
import Settings from './pages/Settings';

// Placeholder components
const Placeholder = ({ title }) => (
  <div className="p-4 bg-white dark:bg-slate-800 rounded-lg shadow border border-slate-100 dark:border-slate-700">
    <h2 className="text-xl font-bold mb-2 text-slate-800 dark:text-white">{title}</h2>
    <p className="text-slate-500 dark:text-slate-400">This module is under development.</p>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Dashboard />} />

                <Route path="students" element={<StudentList />} />
                <Route path="students/add" element={<AddStudent />} />
                <Route path="students/:id" element={<StudentProfile />} />

                <Route path="teachers" element={<TeacherList />} />
                <Route path="teachers/add" element={<AddTeacher />} />
                <Route path="teachers/:id" element={<TeacherProfile />} />

                <Route path="staff" element={<StaffList />} />
                <Route path="staff/add" element={<AddStaff />} />

                <Route path="finance" element={<Finance />} />

                <Route path="academics" element={<Academics />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="users" element={<Placeholder title="User & Role Management" />} />
                <Route path="settings" element={<Settings />} />
                <Route path="help" element={<Placeholder title="Help & Support" />} />
              </Route>
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
