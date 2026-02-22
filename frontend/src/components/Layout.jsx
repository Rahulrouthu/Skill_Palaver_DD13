import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { User } from 'lucide-react';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-[#f8fafc]">
            <header className="sticky top-4 z-50 mx-4 sm:mx-6 lg:mx-8 mb-8 bg-white rounded-xl shadow-sm border border-slate-100/50 relative">
                <div className="px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3">
                        <h1 className="text-xl font-bold text-blue-600 tracking-tight">Release Quality Tracker</h1>
                    </Link>
                </div>
            </header>
            <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-2 animate-fade-in relative z-10">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
