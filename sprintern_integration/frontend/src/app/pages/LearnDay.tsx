import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft, ArrowRight, BookOpen, Video, FileText, Download, Lock, Unlock,
    CheckCircle2, Loader2, AlertCircle, Play, Clock, Award, HelpCircle
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface DayData {
    dayNumber: number;
    title: string;
    description: string;
    moduleId: string;
    notesPdfUrl: string | null;
    video: {
        id: string;
        durationSeconds: number;
        resolution: string | null;
        progress: {
            watchDurationSeconds: number;
            completionPercentage: number;
            lastPositionSeconds: number;
            completed: boolean;
        } | null;
    } | null;
    quiz: {
        attempted: boolean;
        passed: boolean;
        attempts: number;
        cooldownUntil: string | null;
        cooldownActive: boolean;
    };
    isLocked: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const poppins: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const outfit: React.CSSProperties = { fontFamily: "'Outfit', sans-serif" };

function formatDuration(seconds: number | null): string {
    if (!seconds) return '—';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
}

// ── Component ─────────────────────────────────────────────────────────────────

const LearnDay = () => {
    const { enrollmentId, dayNumber } = useParams<{ enrollmentId: string; dayNumber: string }>();
    const navigate = useNavigate();
    const [day, setDay] = useState<DayData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const dayNum = parseInt(dayNumber || '1', 10);

    useEffect(() => {
        if (!enrollmentId || !dayNumber) return;

        const fetchDay = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch(`/api/learn/${enrollmentId}/day/${dayNumber}`, { credentials: 'include' });
                const json = await res.json().catch(() => ({}));

                if (!res.ok) {
                    throw new Error(json?.error?.message || 'Failed to load day content');
                }

                setDay(json.data.day);
            } catch (err: any) {
                setError(err.message || 'Something went wrong');
            } finally {
                setLoading(false);
            }
        };
        fetchDay();
        window.scrollTo(0, 0);
    }, [enrollmentId, dayNumber]);

    // ── Loading ─────────────────────────────────────────────────────────────────

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
                    <p className="text-gray-500" style={{ ...poppins, fontWeight: 500 }}>Loading Day {dayNum}…</p>
                </div>
            </div>
        );
    }

    // ── Error ───────────────────────────────────────────────────────────────────

    if (error || !day) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <div className="flex flex-col items-center gap-4 text-center max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-400" />
                    <h2 className="text-2xl font-bold text-gray-900" style={{ ...outfit, fontWeight: 800 }}>
                        Can't Access This Day
                    </h2>
                    <p className="text-gray-500" style={{ ...poppins, fontSize: '15px' }}>
                        {error || 'Content not found'}
                    </p>
                    <Link
                        to="/dashboard"
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg transition-all hover:scale-105"
                        style={{ ...poppins, fontWeight: 600 }}
                    >
                        Back to Dashboard
                    </Link>
                </div>
            </div>
        );
    }

    // ── Render ──────────────────────────────────────────────────────────────────

    return (
        <div className="min-h-screen pt-20 pb-16">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                <div className="max-w-5xl mx-auto px-6 py-8">
                    <Link
                        to="/dashboard"
                        className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4 text-sm"
                        style={{ ...poppins, fontWeight: 500 }}
                    >
                        <ArrowLeft className="w-4 h-4" /> My Learning
                    </Link>

                    <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 rounded-full bg-white/20 text-sm" style={{ ...poppins, fontWeight: 600 }}>
                            Day {day.dayNumber} of 7
                        </span>
                        {day.quiz.passed && (
                            <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-green-400/30 text-sm" style={{ ...poppins, fontWeight: 600 }}>
                                <CheckCircle2 className="w-3.5 h-3.5" /> Quiz Passed
                            </span>
                        )}
                    </div>

                    <h1 style={{ ...outfit, fontWeight: 800, fontSize: 'clamp(24px, 4vw, 36px)' }}>
                        {day.title}
                    </h1>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 mt-8 grid md:grid-cols-3 gap-8">

                {/* Main content — Left */}
                <div className="md:col-span-2 space-y-6">

                    {/* Video player placeholder */}
                    {day.video && (
                        <div className="bg-gray-900 rounded-2xl overflow-hidden aspect-video flex items-center justify-center relative">
                            <div className="text-center text-white/70">
                                <Play className="w-16 h-16 mx-auto mb-3 text-white/50" />
                                <p className="text-sm" style={poppins}>Video Lecture</p>
                                <p className="text-xs text-white/50 mt-1" style={poppins}>
                                    Duration: {formatDuration(day.video.durationSeconds)}
                                    {day.video.progress?.completed && ' · Completed ✓'}
                                </p>
                            </div>
                            {day.video.progress && !day.video.progress.completed && (
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                                    <div
                                        className="h-full bg-purple-500"
                                        style={{ width: `${day.video.progress.completionPercentage}%` }}
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    {/* Content */}
                    <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                            <BookOpen className="w-5 h-5 text-purple-600" /> Lesson Content
                        </h2>
                        <div className="text-gray-600 leading-relaxed whitespace-pre-line" style={{ ...poppins, fontSize: '15px', lineHeight: 1.8 }}>
                            {day.description}
                        </div>
                    </div>

                    {/* Notes download */}
                    {day.notesPdfUrl && (
                        <a
                            href={day.notesPdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors"
                        >
                            <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                                <Download className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-purple-900" style={poppins}>Download Notes</p>
                                <p className="text-xs text-purple-600" style={poppins}>PDF format</p>
                            </div>
                        </a>
                    )}
                </div>

                {/* Sidebar — Right */}
                <div className="space-y-6">

                    {/* Quiz card */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
                        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                            <HelpCircle className="w-5 h-5 text-purple-600" /> Day {day.dayNumber} Quiz
                        </h3>

                        {day.quiz.passed ? (
                            <div className="text-center py-4">
                                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
                                <p className="text-green-700 font-semibold" style={poppins}>Quiz Passed!</p>
                                <p className="text-sm text-gray-500 mt-1" style={poppins}>
                                    {day.quiz.attempts} attempt{day.quiz.attempts !== 1 ? 's' : ''}
                                </p>
                            </div>
                        ) : day.quiz.cooldownActive ? (
                            <div className="text-center py-4">
                                <Clock className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                                <p className="text-amber-700 font-semibold" style={poppins}>Cooldown Active</p>
                                <p className="text-sm text-gray-500 mt-1" style={poppins}>
                                    Try again after {new Date(day.quiz.cooldownUntil!).toLocaleTimeString()}
                                </p>
                            </div>
                        ) : (
                            <>
                                <p className="text-sm text-gray-500 mb-4" style={poppins}>
                                    Pass the quiz to unlock Day {dayNum + 1}.
                                    {day.quiz.attempts > 0 && ` (${day.quiz.attempts} attempt${day.quiz.attempts !== 1 ? 's' : ''} so far)`}
                                </p>
                                <Link
                                    to={`/quiz/${day.moduleId}?enrollmentId=${enrollmentId}`}
                                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg transition-all hover:scale-[1.02] active:scale-95"
                                    style={{ ...poppins, fontWeight: 600 }}
                                >
                                    <HelpCircle className="w-4 h-4" /> Start Quiz
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Day navigation */}
                    <div className="flex gap-2">
                        {dayNum > 1 && (
                            <button
                                onClick={() => navigate(`/learn/${enrollmentId}/day/${dayNum - 1}`)}
                                className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm transition-colors"
                                style={{ ...poppins, fontWeight: 500 }}
                            >
                                <ArrowLeft className="w-4 h-4" /> Day {dayNum - 1}
                            </button>
                        )}
                        {dayNum < 7 && (
                            <button
                                onClick={() => navigate(`/learn/${enrollmentId}/day/${dayNum + 1}`)}
                                className="flex-1 flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 text-sm transition-colors"
                                style={{ ...poppins, fontWeight: 500 }}
                            >
                                Day {dayNum + 1} <ArrowRight className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Progress dots */}
                    <div className="flex justify-center gap-2">
                        {Array.from({ length: 7 }, (_, i) => i + 1).map(d => (
                            <button
                                key={d}
                                onClick={() => navigate(`/learn/${enrollmentId}/day/${d}`)}
                                className={`w-8 h-8 rounded-full text-xs flex items-center justify-center transition-all ${d === dayNum
                                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                                        : 'bg-gray-100 text-gray-500 hover:bg-purple-100 hover:text-purple-700'
                                    }`}
                                style={{ ...poppins, fontWeight: 600 }}
                            >
                                {d}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LearnDay;
