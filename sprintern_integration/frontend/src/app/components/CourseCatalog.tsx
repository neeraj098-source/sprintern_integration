import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Star, Award, CheckCircle2, Sparkles, Filter, Loader2, AlertCircle } from 'lucide-react';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface BackendCourse {
  id: number;
  courseId: string;
  courseName: string;
  slug: string;
  affiliatedBranch: string;
  coursePrice: number;
  courseThumbnail: string | null;
  courseDescription: string;
  tags: string[];
  createdAt: string;
}

interface ApiResponse {
  success: boolean;
  data: {
    courses: BackendCourse[];
  };
  error: null | { message: string };
}

interface Course {
  id: number;
  slug: string;
  branch: string;
  category: string;
  title: string;
  duration: string;
  students: string;
  rating: number;
  price: string;
  originalPrice: string;
  branchGradient: string;
  features: string[];
  tools: string[];
  popular?: boolean;
}

interface CourseCardProps extends Course {
  index: number;
}

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

const getBranchGradient = (branch: string): string => {
  const normalized = branch.toLowerCase();
  if (normalized.includes('chemical')) return 'from-pink-500 to-rose-500';
  if (normalized.includes('civil')) return 'from-emerald-500 to-teal-500';
  if (normalized.includes('mechanical')) return 'from-purple-500 to-indigo-500';
  if (normalized.includes('electrical')) return 'from-blue-500 to-cyan-500';
  if (normalized.includes('electronic')) return 'from-red-500 to-pink-500';
  if (normalized.includes('computer') || normalized.includes('it') || normalized.includes('cse')) return 'from-green-500 to-emerald-500';
  return 'from-gray-500 to-slate-500'; // Default
};

const mapBackendToFrontendCourse = (backendCourse: BackendCourse): Course => {
  const tags = Array.isArray(backendCourse.tags) ? backendCourse.tags : [];
  return {
    id: backendCourse.id,
    slug: backendCourse.slug,
    branch: backendCourse.affiliatedBranch,
    category: backendCourse.affiliatedBranch,
    title: backendCourse.courseName,
    duration: '14 Days',
    students: 'New',
    rating: 5.0,
    price: `₹${backendCourse.coursePrice}`,
    originalPrice: `₹${Math.round(backendCourse.coursePrice * 1.5)}`,
    branchGradient: getBranchGradient(backendCourse.affiliatedBranch),
    features: tags.slice(0, 4),
    tools: tags.slice(0, 3),
    popular: false,
  };
};

// ============================================================================
// COMPONENTS
// ============================================================================

const CourseCard: React.FC<CourseCardProps> = ({
  slug,
  branch,
  branchGradient,
  title,
  duration,
  students,
  rating,
  price,
  originalPrice,
  features,
  tools,
  popular,
  index
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link to={`/course/${slug}`} className="block">
      <div
        className="relative group animate-fade-in-up"
        style={{ animationDelay: `${index * 100}ms` }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Popular Badge */}
        {popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
            <div className="relative">
              {/* Badge Neon Glow */}
              <div className="absolute inset-0 rounded-full blur-lg opacity-70"
                style={{ boxShadow: '0 0 30px rgba(251, 146, 60, 0.6)' }}
              />
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg border border-yellow-300/50">
                <Sparkles className="w-4 h-4 text-white" />
                <span
                  className="text-white"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    fontSize: '12px'
                  }}
                >
                  MOST POPULAR
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced 3D Shadow */}
        <div className={`absolute inset-0 bg-gradient-to-br ${branchGradient} rounded-3xl transform translate-y-0 translate-x-0 group-hover:translate-y-1 group-hover:translate-x-1 transition-all duration-100 ease-out opacity-10`} />

        {/* Multi-layer Neon Glow */}
        <div className={`absolute -inset-3 rounded-3xl bg-gradient-to-br ${branchGradient} opacity-0 group-hover:opacity-20 blur-2xl transition-all duration-700 ease-out`} />
        <div className={`absolute -inset-1 rounded-3xl bg-gradient-to-br ${branchGradient} opacity-0 group-hover:opacity-30 blur-xl transition-all duration-500 ease-out`} />

        {/* Enhanced Glassmorphic Card Container */}
        <div className={`relative backdrop-blur-xl rounded-3xl overflow-hidden shadow-lg border-2 transition-all duration-500 ease-out hover:-translate-y-3 hover:-translate-x-3`}
          style={{
            borderColor: isHovered ? (popular ? 'rgba(251, 191, 36, 0.5)' : 'rgba(168, 85, 247, 0.5)') : (popular ? 'rgba(251, 191, 36, 0.3)' : 'rgba(243, 244, 246, 0.5)'),
            background: isHovered
              ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 255, 255, 0.85) 100%)',
            boxShadow: isHovered
              ? '0 15px 40px rgba(139, 92, 246, 0.15), inset 0 1px 0 rgba(255, 255, 255, 1)'
              : '0 4px 15px rgba(0, 0, 0, 0.05)'
          }}
        >
          {/* Overall Shine Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/50 to-white/0 transform -translate-x-full -translate-y-full group-hover:translate-x-full group-hover:translate-y-full transition-transform duration-1000 ease-out"
            style={{ transform: 'rotate(-10deg) scale(2)' }}
          />

          {/* Header with Enhanced Gradient Background */}
          <div className={`relative p-4 bg-gradient-to-br ${branchGradient} overflow-hidden`}>
            {/* Animated Pattern */}
            <div className="absolute inset-0 opacity-3">
              <div className="absolute inset-0" style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }} />
            </div>

            {/* Shine effect on header */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

            {/* Branch Badge & Rating */}
            <div className="relative flex items-center justify-between mb-4">
              <span
                className="px-3 py-1 rounded-full bg-white/30 backdrop-blur-md text-white border border-white/40"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '12px',
                  letterSpacing: '0.5px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                }}
              >
                {branch}
              </span>

              {/* Rating with glow */}
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-white/30 backdrop-blur-md border border-white/40"
                style={{ boxShadow: isHovered ? '0 4px 6px rgba(250, 204, 21, 0.4)' : '0 4px 12px rgba(0, 0, 0, 0.1)' }}
              >
                <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                <span
                  className="text-white"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: '13px'
                  }}
                >
                  {rating}
                </span>
              </div>
            </div>

            {/* Title */}
            <h3
              className="text-white mb-3 relative"
              style={{
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 700,
                fontSize: 'clamp(20px, 3vw, 24px)',
                lineHeight: '1.3',
                minHeight: '62px',
                textShadow: isHovered ? '0 2px 20px rgba(0, 0, 0, 0.2)' : 'none'
              }}
            >
              {title}
            </h3>

            {/* Tools */}
            <div className="flex flex-wrap gap-2">
              {tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 rounded bg-white/30 backdrop-blur-md text-white border border-white/40 hover:bg-white/40 transition-all duration-200"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '11px',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.2)'
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6 relative">
            {/* Stats */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '14px'
                  }}
                >
                  {duration}
                </span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-300" />
              <div className="flex items-center gap-2 text-gray-600">
                <Users className="w-4 h-4" />
                <span
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 500,
                    fontSize: '14px'
                  }}
                >
                  {students}
                </span>
              </div>
            </div>

            {/* Features with stagger animation */}
            <div className="space-y-3 mb-6">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 transition-all duration-300"
                  style={{
                    transform: isHovered ? 'translateX(4px)' : 'translateX(0)',
                    transitionDelay: `${idx * 50}ms`
                  }}
                >
                  <div className={`flex-shrink-0 w-5 h-5 rounded-lg bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mt-0.5 transition-all duration-300`}
                    style={{
                      boxShadow: isHovered ? '0 4px 12px rgba(52, 211, 153, 0.4)' : '0 2px 8px rgba(52, 211, 153, 0.2)',
                      transform: isHovered ? 'scale(1.1) rotate(5deg)' : 'scale(1)'
                    }}
                  >
                    <CheckCircle2 className="w-3 h-3 text-white" strokeWidth={3} />
                  </div>
                  <span
                    className="text-gray-600"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '1.5'
                    }}
                  >
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Price Section */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-baseline gap-2">
                  <span
                    className={`bg-gradient-to-r ${branchGradient} bg-clip-text text-transparent`}
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontWeight: 800,
                      fontSize: 'clamp(28px, 4vw, 32px)'
                    }}
                  >
                    {price}
                  </span>
                  <span
                    className="text-gray-400 line-through"
                    style={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 500,
                      fontSize: '16px'
                    }}
                  >
                    {originalPrice}
                  </span>
                </div>
                <span
                  className="text-green-600"
                  style={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: '12px'
                  }}
                >
                  Limited Time Offer
                </span>
              </div>
            </div>

            {/* Enhanced 3D CTA Button */}
            <button
              className={`relative w-full py-4 rounded-xl overflow-hidden group/btn transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl`}
            >
              {/* 3D Shadow */}
              <div className={`absolute inset-0 bg-gradient-to-r ${branchGradient} opacity-70 transform translate-y-1 group-hover/btn:translate-y-2 transition-all duration-300 rounded-xl`} />

              {/* Button Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${branchGradient}`} />

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/40 to-white/0 translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-700" />

              {/* Inner Highlight */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent" />

              <span
                className="relative flex items-center justify-center gap-2 text-white z-10"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '16px'
                }}
              >
                <Award className="w-5 h-5 group-hover/btn:rotate-12 transition-transform duration-300" />
                Enroll Now
              </span>
            </button>
          </div>

          {/* Decorative Corner with pulse */}
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${branchGradient} rounded-bl-full transition-opacity duration-500`}
            style={{ opacity: isHovered ? 0.08 : 0.04 }}
          />
        </div>
      </div>
    </Link>
  );
};

const CourseCatalog = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categories = ['All', 'Chemical', 'Civil', 'Mechanical', 'Electrical', 'Electronic & Communication', 'CSE/IT'];

  // Fetch courses from API
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const apiUrl = import.meta.env.VITE_API_URL || '/api';
        const response = await fetch(`${apiUrl}/courses?limit=50`);

        if (!response.ok) {
          throw new Error('Failed to fetch courses');
        }

        const json: ApiResponse = await response.json();

        if (json.success) {
          const mappedCourses = json.data.courses.map(mapBackendToFrontendCourse);
          setCourses(mappedCourses);
        } else {
          throw new Error(json.error?.message || 'Failed to load courses');
        }
      } catch (err) {
        console.error('Error fetching courses:', err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = activeCategory === 'All'
    ? courses
    : courses.filter(course => course.category.includes(activeCategory.split(' ')[0]) || course.branch.includes(activeCategory.split(' ')[0]));

  if (loading) {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full min-h-[400px] flex flex-col items-center justify-center text-red-500 gap-2">
        <AlertCircle className="w-8 h-8" />
        <p>Failed to load courses. Please try again later.</p>
        <p className="text-sm text-gray-500">{error}</p>
      </div>
    );
  }

  return (
    <section id="courses" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-white/50 backdrop-blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 mb-4 animate-fade-in">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-semibold text-purple-700 tracking-wide uppercase">
              Industry-Ready Certification
            </span>
          </div>

          <h2
            className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 mb-6"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Explore Our Course Catalog
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 animate-fade-in animation-delay-200">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100">
              <Filter className="w-4 h-4 text-gray-600" />
              <span
                className="text-gray-600"
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                Filter:
              </span>
            </div>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-lg transition-all duration-300 ${activeCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                  : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-purple-200'
                  }`}
                style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px'
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Bar - Animated Loop */}
        <CourseStatsLoop />

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredCourses.map((course, index) => (
            <CourseCard key={course.id} {...course} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center animate-fade-in animation-delay-400">
          <p
            className="text-gray-600 mb-6"
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 500,
              fontSize: '16px'
            }}
          >
            Can't find your specialization? We're constantly adding new courses!
          </p>
          <button
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all hover:scale-105 active:scale-95"
          >
            <span
              className="flex items-center gap-2"
              style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: '16px'
              }}
            >
              Request a Course
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CourseCatalog;