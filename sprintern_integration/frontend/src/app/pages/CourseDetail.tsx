import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ArrowLeft, Clock, Users, Star, Award, BookOpen, Lock, Unlock, CheckCircle2,
    Loader2, AlertCircle, ChevronDown, ChevronUp, Sparkles, FileText, Download
} from 'lucide-react';

// ── Types ─────────────────────────────────────────────────────────────────────

interface CourseData {
    id: string;
    courseId: string;
    courseName: string;
    slug: string;
    affiliatedBranch: string;
    coursePrice: string;
    courseThumbnail: string;
    courseDescription: string;
    courseTranscriptUrl: string | null;
    problemStatementText: string;
    problemStatementPdfUrl: string | null;
    tags: Record<string, unknown>;
    createdAt: string;
    updatedAt: string;
    _count: { modules: number; enrollments: number };
}

interface ModuleData {
    id: string;
    dayNumber: number;
    title: string;
    isFreePreview: boolean;
    isLocked: boolean;
    quizPassed: boolean | null;
    isEnrolled: boolean;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const branchColors: Record<string, { gradient: string; bg: string; text: string }> = {
    Chemical: { gradient: 'from-pink-500 to-rose-500', bg: 'bg-pink-50', text: 'text-pink-700' },
    Civil: { gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50', text: 'text-emerald-700' },
    Mechanical: { gradient: 'from-purple-500 to-indigo-500', bg: 'bg-purple-50', text: 'text-purple-700' },
    Electrical: { gradient: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50', text: 'text-blue-700' },
    ECE: { gradient: 'from-red-500 to-pink-500', bg: 'bg-red-50', text: 'text-red-700' },
    'CS/IT': { gradient: 'from-green-500 to-emerald-500', bg: 'bg-green-50', text: 'text-green-700' },
};
const defaultBranch = { gradient: 'from-gray-500 to-slate-500', bg: 'bg-gray-50', text: 'text-gray-700' };

const poppins: React.CSSProperties = { fontFamily: "'Poppins', sans-serif" };
const outfit: React.CSSProperties = { fontFamily: "'Outfit', sans-serif" };

// ── Component ─────────────────────────────────────────────────────────────────

const CourseDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const [course, setCourse] = useState<CourseData | null>(null);
    const [modules, setModules] = useState<ModuleData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showAllModules, setShowAllModules] = useState(false);

    useEffect(() => {
        if (!slug) return;
        const fetchAll = async () => {
            setLoading(true);
            setError(null);
            try {
                const [courseRes, modulesRes] = await Promise.all([
                    fetch(`/api/courses/${slug}`, { credentials: 'include' }),
                    fetch(`/api/courses/${slug}/modules`, { credentials: 'include' }),
                ]);

                const courseJson = await courseRes.json().catch(() => ({}));
                const modulesJson = await modulesRes.json().catch(() => ({}));

                if (!courseRes.ok || !courseJson.success) {
                    throw new Error(courseJson?.error?.message || 'Course not found');
                }

                setCourse(courseJson.data.course);
                if (modulesRes.ok && modulesJson.success) {
                    setModules(modulesJson.data.modules);
                }
            } catch (err: any) {
                setError(err.message || 'Failed to load course');
            } finally {
                setLoading(false);
            }
        };
        fetchAll();
        window.scrollTo(0, 0);
    }, [slug]);

    // ── Loading ─────────────────────────────────────────────────────────────────

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-10 h-10 text-purple-600 animate-spin" />
                    <p className="text-gray-500" style={{ ...poppins, fontWeight: 500 }}>Loading course…</p>
                </div>
            </div>
        );
    }

    // ── Error ───────────────────────────────────────────────────────────────────

    if (error || !course) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24">
                <div className="flex flex-col items-center gap-4 text-center max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-400" />
                    <h2 className="text-2xl font-bold text-gray-900" style={{ ...outfit, fontWeight: 800 }}>
                        Course Not Found
                    </h2>
                    <p className="text-gray-500" style={{ ...poppins, fontSize: '15px' }}>
                        {error || "We couldn't find the course you're looking for."}
                    </p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg transition-all hover:scale-105 active:scale-95"
                        style={{ ...poppins, fontWeight: 600 }}
                    >
                        <ArrowLeft className="w-4 h-4" /> Back to Courses
                    </Link>
                </div>
            </div>
        );
    }

    // ── Data prep ───────────────────────────────────────────────────────────────

    const bc = branchColors[course.affiliatedBranch] || defaultBranch;
    const price = Number(course.coursePrice);
    const origPrice = Math.round(price * 1.5);
    const discount = Math.round(((origPrice - price) / origPrice) * 100);
    const tags: string[] = Array.isArray(course.tags) ? course.tags as string[] : [];
    const visibleModules = showAllModules ? modules : modules.slice(0, 7);
    const isEnrolled = modules.some(m => m.isEnrolled);

    // ── Render ──────────────────────────────────────────────────────────────────

    return (
        <div className="pt-20 pb-16">
            {/* Breadcrumb */}
            <div className="max-w-6xl mx-auto px-6 py-4">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-gray-500 hover:text-purple-600 transition-colors group"
                    style={{ ...poppins, fontWeight: 500, fontSize: '14px' }}
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to all courses
                </Link>
            </div>

            {/* ── Hero Banner ── */}
            <div className="max-w-6xl mx-auto px-6 mb-12">
                <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${bc.gradient} p-8 md:p-12`}>
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-xl" />
                    <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-xl" />

                    <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
                        <div className="flex-1">
                            {/* Branch badge */}
                            <span
                                className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-lg text-white text-sm mb-4"
                                style={{ ...poppins, fontWeight: 600 }}
                            >
                                {course.affiliatedBranch} Engineering
                            </span>

                            {/* Title */}
                            <h1
                                className="text-white mb-4"
                                style={{ ...outfit, fontWeight: 800, fontSize: 'clamp(28px, 5vw, 44px)', lineHeight: 1.15 }}
                            >
                                {course.courseName}
                            </h1>

                            {/* Stats row */}
                            <div className="flex flex-wrap items-center gap-4 text-white/90 mb-6">
                                <div className="flex items-center gap-1.5" style={{ ...poppins, fontWeight: 500, fontSize: '14px' }}>
                                    <Clock className="w-4 h-4" /> 14 Days
                                </div>
                                <div className="flex items-center gap-1.5" style={{ ...poppins, fontWeight: 500, fontSize: '14px' }}>
                                    <BookOpen className="w-4 h-4" /> {course._count.modules} Modules
                                </div>
                                <div className="flex items-center gap-1.5" style={{ ...poppins, fontWeight: 500, fontSize: '14px' }}>
                                    <Users className="w-4 h-4" /> {course._count.enrollments || 'New'} Students
                                </div>
                                <div className="flex items-center gap-1.5" style={{ ...poppins, fontWeight: 500, fontSize: '14px' }}>
                                    <Star className="w-4 h-4 fill-yellow-300 text-yellow-300" /> 5.0
                                </div>
                            </div>

                            {/* Tags */}
                            {tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 rounded-lg bg-white/15 backdrop-blur-sm text-white text-xs" style={{ ...poppins, fontWeight: 500 }}>
                                            {String(tag)}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Price card */}
                        <div className="w-full md:w-72 bg-white rounded-2xl p-6 shadow-2xl">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-3xl font-bold text-gray-900" style={{ ...outfit, fontWeight: 800 }}>₹{price}</span>
                                <span className="text-lg text-gray-400 line-through" style={poppins}>₹{origPrice}</span>
                                <span className="text-sm text-green-600 font-semibold bg-green-50 px-2 py-0.5 rounded-full" style={poppins}>
                                    {discount}% OFF
                                </span>
                            </div>
                            <p className="text-gray-500 text-xs mb-5" style={poppins}>One-time payment · Lifetime access</p>

                            {isEnrolled ? (
                                <button
                                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold text-lg hover:shadow-lg transition-all hover:scale-[1.02] active:scale-95"
                                    style={{ ...poppins, fontWeight: 700 }}
                                >
                                    <CheckCircle2 className="w-5 h-5 inline mr-2 -mt-0.5" />
                                    Continue Learning
                                </button>
                            ) : (
                                <button
                                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all hover:scale-[1.02] active:scale-95"
                                    style={{ ...poppins, fontWeight: 700 }}
                                >
                                    Enroll Now
                                </button>
                            )}

                            <div className="mt-4 space-y-2">
                                {['Industry certificate', '14-day structured path', 'Mentorship support', 'Project-based learning'].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2 text-gray-600 text-sm" style={poppins}>
                                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Content Grid ── */}
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

                {/* Left — Description + Problem Statement */}
                <div className="md:col-span-2 space-y-8">

                    {/* Description */}
                    <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                            <Sparkles className="w-5 h-5 text-purple-600" /> About This Course
                        </h2>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line" style={{ ...poppins, fontSize: '15px', lineHeight: 1.8 }}>
                            {course.courseDescription}
                        </p>
                    </div>

                    {/* Problem Statement */}
                    {course.problemStatementText && (
                        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                                <FileText className="w-5 h-5 text-purple-600" /> Problem Statement
                            </h2>
                            <p className="text-gray-600 leading-relaxed whitespace-pre-line" style={{ ...poppins, fontSize: '15px', lineHeight: 1.8 }}>
                                {course.problemStatementText}
                            </p>
                            {course.problemStatementPdfUrl && (
                                <a
                                    href={course.problemStatementPdfUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-xl bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors"
                                    style={{ ...poppins, fontWeight: 600, fontSize: '14px' }}
                                >
                                    <Download className="w-4 h-4" /> Download PDF
                                </a>
                            )}
                        </div>
                    )}
                </div>

                {/* Right — Module List */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
                        <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2" style={{ ...outfit, fontWeight: 700 }}>
                            <BookOpen className="w-5 h-5 text-purple-600" /> Course Modules
                            <span className="text-gray-400 font-normal text-sm">({modules.length} days)</span>
                        </h2>

                        {modules.length === 0 ? (
                            <p className="text-gray-400 text-sm" style={poppins}>Module details coming soon.</p>
                        ) : (
                            <div className="space-y-2">
                                {visibleModules.map((mod) => (
                                    <div
                                        key={mod.id}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${mod.isLocked
                                                ? 'bg-gray-50 text-gray-400'
                                                : mod.quizPassed
                                                    ? 'bg-green-50 text-green-700'
                                                    : 'bg-purple-50 text-purple-700'
                                            }`}
                                    >
                                        {/* Status icon */}
                                        <div className="flex-shrink-0">
                                            {mod.quizPassed ? (
                                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                                            ) : mod.isLocked ? (
                                                <Lock className="w-4 h-4" />
                                            ) : (
                                                <Unlock className="w-4 h-4 text-purple-600" />
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <span className="text-xs font-semibold uppercase tracking-wide opacity-60" style={poppins}>
                                                Day {mod.dayNumber}
                                            </span>
                                            <p className="text-sm font-medium truncate" style={{ ...poppins, fontWeight: 500 }}>
                                                {mod.title}
                                            </p>
                                        </div>

                                        {/* Free preview badge */}
                                        {mod.isFreePreview && (
                                            <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 font-semibold flex-shrink-0" style={poppins}>
                                                Free
                                            </span>
                                        )}
                                    </div>
                                ))}

                                {/* Show more/less */}
                                {modules.length > 7 && (
                                    <button
                                        onClick={() => setShowAllModules(!showAllModules)}
                                        className="w-full flex items-center justify-center gap-1 py-2 text-purple-600 text-sm hover:text-purple-700 transition-colors"
                                        style={{ ...poppins, fontWeight: 600 }}
                                    >
                                        {showAllModules ? (
                                            <><ChevronUp className="w-4 h-4" /> Show Less</>
                                        ) : (
                                            <><ChevronDown className="w-4 h-4" /> Show All {modules.length} Days</>
                                        )}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
