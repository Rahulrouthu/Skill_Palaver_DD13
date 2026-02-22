import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ArrowRight, ArrowRightCircle, CheckCircle, XCircle, AlertTriangle, Activity } from 'lucide-react';

const Comparison = () => {
    // Expected URL: /compare/:baseId/:compareId
    const { baseId, compareId } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchComparison();
    }, [baseId, compareId]);

    const fetchComparison = async () => {
        try {
            const response = await axios.get(`http://localhost:3001/api/diff/${baseId}/${compareId}`);
            setData(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch comparison", error);
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-32 animate-pulse-slow">
            <Activity className="w-12 h-12 text-blue-500 mb-6" />
            <div className="text-xl text-slate-600 font-medium">Loading Comparison...</div>
        </div>
    );
    if (!data) return (
        <div className="flex flex-col items-center justify-center py-32">
            <AlertTriangle className="w-12 h-12 text-yellow-500 mb-6" />
            <div className="text-xl text-slate-800 font-medium mb-4">Comparison data not found</div>
            <Link to="/" className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition">Return to Dashboard</Link>
        </div>
    );

    const getStatusStyle = (status) => {
        if (status === 'PASS') return 'bg-green-50 text-green-700 border-green-200';
        if (status === 'FAIL') return 'bg-red-50 text-red-700 border-red-200';
        return 'bg-amber-50 text-amber-700 border-amber-200';
    };

    const StatusBadge = ({ status }) => (
        <div className={`px-3 py-1 rounded-full font-bold tracking-wider text-xs border shadow-sm flex items-center gap-1.5 w-max ${getStatusStyle(status)}`}>
            {status === 'PASS' && <CheckCircle className="w-3.5 h-3.5" />}
            {status === 'FAIL' && <XCircle className="w-3.5 h-3.5" />}
            {status === 'SKIP' && <AlertTriangle className="w-3.5 h-3.5" />}
            {status}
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

            <div className="glass-card p-10 rounded-3xl relative overflow-hidden group border-none shadow-[0_8px_30px_rgb(0,0,0,0.06)] bg-gradient-to-br from-white to-slate-50">
                <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full blur-3xl opacity-20 transition-all duration-700 bg-blue-500"></div>
                <div className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full blur-3xl opacity-20 transition-all duration-700 bg-purple-500"></div>

                <div className="relative z-10 text-center flex flex-col items-center">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl mb-6 shadow-sm">
                        <ArrowRightCircle className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-800 mb-8">Run Comparison</h2>

                    <div className="flex items-center justify-center gap-6 w-full max-w-2xl">
                        <div className="flex-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1 duration-300">
                            <div className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1">Base Run</div>
                            <div className="text-4xl font-black text-slate-800">#{data.baseRunId}</div>
                        </div>

                        <div className="flex-shrink-0 text-slate-300">
                            <ArrowRight className="w-8 h-8" />
                        </div>

                        <div className="flex-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm transition-transform hover:-translate-y-1 duration-300">
                            <div className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-1">Compare Run</div>
                            <div className="text-4xl font-black text-blue-600">#{data.compareRunId}</div>
                        </div>
                    </div>
                </div>
            </div>

            {data.diff.length === 0 ? (
                <div className="glass-card p-12 rounded-3xl text-center flex flex-col items-center justify-center">
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-6">
                        <CheckCircle className="w-10 h-10 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">No differences found!</h3>
                    <p className="text-slate-500 font-medium">Both test runs produced identical outcomes.</p>
                </div>
            ) : (
                <div className="glass-card rounded-2xl overflow-hidden shadow-sm">
                    <div className="px-8 py-5 bg-white border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-slate-800">
                            Differences Identified
                        </h3>
                        <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full text-sm">
                            {data.diff.length} tests changed
                        </span>
                    </div>
                    <div className="divide-y divide-slate-50 bg-slate-50/50">
                        {data.diff.map((diff, idx) => (
                            <div key={idx} className="px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white transition-colors duration-300">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-1">
                                        {diff.type === 'NEW' ? (
                                            <span className="bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded shadow-sm border border-blue-200">NEW</span>
                                        ) : (
                                            <span className="bg-yellow-100 text-yellow-700 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded shadow-sm border border-yellow-200">CHANGED</span>
                                        )}
                                        <span className="font-semibold text-slate-800 text-lg">{diff.key.split('.').pop()}</span>
                                    </div>
                                    <span className="font-mono text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded inline-block mt-2">
                                        {diff.key}
                                    </span>
                                </div>

                                {diff.type === 'CHANGED' && (
                                    <div className="flex items-center bg-white border border-slate-100 p-2 rounded-xl shadow-sm gap-3">
                                        <StatusBadge status={diff.from} />
                                        <div className="text-slate-300">
                                            <ArrowRight className="w-4 h-4" />
                                        </div>
                                        <StatusBadge status={diff.to} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
};

export default Comparison;
