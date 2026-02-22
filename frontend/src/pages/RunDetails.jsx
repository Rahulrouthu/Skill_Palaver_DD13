import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle, XCircle, AlertTriangle, Clock, Box, Activity, ChevronRight } from 'lucide-react';

const RunDetails = () => {
    const { id } = useParams();
    const [run, setRun] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRunDetails();
    }, [id]);

    const fetchRunDetails = async () => {
        try {
            const response = await axios.get(`http://localhost:3001/api/runs/${id}`);
            setRun(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch run details", error);
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-32 animate-pulse-slow">
            <Activity className="w-12 h-12 text-blue-500 mb-6" />
            <div className="text-xl text-slate-600 font-medium">Loading Run Details...</div>
        </div>
    );
    if (!run) return (
        <div className="flex flex-col items-center justify-center py-32">
            <AlertTriangle className="w-12 h-12 text-yellow-500 mb-6" />
            <div className="text-xl text-slate-800 font-medium mb-4">Run not found</div>
            <Link to="/" className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition">Return to Dashboard</Link>
        </div>
    );

    return (
        <div className="space-y-8 animate-slide-up">
            <Link to="/" className="inline-flex items-center text-slate-500 hover:text-blue-600 font-medium transition-colors group">
                <div className="p-1.5 rounded-full group-hover:bg-blue-50 mr-2 transition-colors">
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                </div>
                Back to Dashboard
            </Link>

            <div className="glass-card p-8 rounded-3xl relative overflow-hidden group">
                <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full blur-3xl opacity-20 transition-all duration-700 ${run.status === 'PASS' ? 'bg-green-500' : 'bg-red-500'}`}></div>

                <div className="flex justify-between items-start relative z-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h2 className="text-3xl font-bold tracking-tight text-slate-800">Test Run <span className="text-blue-600">#{run.id}</span></h2>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500 font-medium">
                            <Clock className="w-4 h-4" />
                            {new Date(run.timestamp).toLocaleString(undefined, {
                                dateStyle: 'full', timeStyle: 'medium'
                            })}
                        </div>
                    </div>
                    <div className={`px-5 py-2 rounded-full font-bold tracking-wider text-sm border shadow-sm flex items-center gap-2 ${run.status === 'PASS'
                            ? 'bg-green-50 text-green-700 border-green-200'
                            : 'bg-red-50 text-red-700 border-red-200'
                        }`}>
                        {run.status === 'PASS' ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {run.status}
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 text-slate-500 mb-3">
                            <Box className="w-4 h-4" />
                            <span className="text-xs uppercase tracking-wider font-semibold">Total Tests</span>
                        </div>
                        <div className="text-3xl font-bold text-slate-800">{run.total_tests}</div>
                    </div>
                    <div className="bg-green-50/50 border border-green-100 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 text-green-600 mb-3">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-xs uppercase tracking-wider font-semibold">Passed</span>
                        </div>
                        <div className="text-3xl font-bold text-green-700">{run.passed_tests}</div>
                    </div>
                    <div className="bg-red-50/50 border border-red-100 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 text-red-600 mb-3">
                            <XCircle className="w-4 h-4" />
                            <span className="text-xs uppercase tracking-wider font-semibold">Failed</span>
                        </div>
                        <div className="text-3xl font-bold text-red-700">{run.failed_tests}</div>
                    </div>
                    <div className="bg-amber-50/50 border border-amber-100 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 text-amber-600 mb-3">
                            <AlertTriangle className="w-4 h-4" />
                            <span className="text-xs uppercase tracking-wider font-semibold">Skipped</span>
                        </div>
                        <div className="text-3xl font-bold text-amber-700">{run.skipped_tests}</div>
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <h3 className="text-xl font-bold text-slate-800 ml-2">Test Suites</h3>
                {run.Suites.map((suite, idx) => (
                    <div key={suite.id} className="glass-card rounded-2xl overflow-hidden" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="px-6 py-5 bg-white border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-slate-800 flex items-center gap-3">
                                <span className={`w-2 h-2 rounded-full ${suite.status === 'PASS' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`}></span>
                                {suite.name}
                            </h3>
                            <span className={`text-xs px-3 py-1 font-bold tracking-wide rounded-full border ${suite.status === 'PASS' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'
                                }`}>
                                {suite.status}
                            </span>
                        </div>
                        <div className="divide-y divide-slate-50 bg-slate-50/30">
                            {suite.Cases.map(testCase => (
                                <div key={testCase.id} className="px-6 py-4 flex flex-col hover:bg-white transition-colors">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1 flex gap-3">
                                            <div className="mt-0.5">
                                                {testCase.status === 'PASS' && <CheckCircle className="w-5 h-5 text-green-500" />}
                                                {testCase.status === 'FAIL' && <XCircle className="w-5 h-5 text-red-500" />}
                                                {testCase.status === 'SKIP' && <AlertTriangle className="w-5 h-5 text-amber-500" />}
                                            </div>
                                            <div>
                                                <span className="font-semibold text-slate-800">{testCase.name}</span>
                                                {testCase.error_message && (
                                                    <div className="mt-3 text-sm text-red-700 bg-red-50 border border-red-100 p-3 rounded-xl shadow-sm">
                                                        <div className="font-mono whitespace-pre-wrap">{testCase.error_message}</div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-xs font-mono font-medium text-slate-500 bg-slate-100/80 px-2.5 py-1 rounded inline-flex items-center gap-1.5 ml-4">
                                            <Clock className="w-3 h-3" />
                                            {testCase.duration}ms
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RunDetails;
