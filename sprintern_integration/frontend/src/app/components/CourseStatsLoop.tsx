import React from 'react';
import { Users, Award, Sparkles, Star, LucideIcon } from 'lucide-react';

interface StatItem {
    label: string;
    value: string;
    icon: LucideIcon;
}

const CourseStatsLoop: React.FC = () => {
    const stats: StatItem[] = [
        { label: 'Active Students', value: '15K+', icon: Users },
        { label: 'Success Rate', value: '96%', icon: Award },
        { label: 'Industry Tools', value: '12+', icon: Sparkles },
        { label: 'Avg Rating', value: '4.8/5', icon: Star },
    ];

    // Duplicate for seamless loop
    const duplicatedStats = [...stats, ...stats, ...stats];

    return (
        <div className="relative w-full overflow-hidden mb-16">
            {/* Fade edges */}
            <div
                className="absolute left-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(to right, rgba(250, 245, 255, 1), transparent)' }}
            />
            <div
                className="absolute right-0 top-0 bottom-0 w-16 md:w-24 z-10 pointer-events-none"
                style={{ background: 'linear-gradient(to left, rgba(250, 245, 255, 1), transparent)' }}
            />

            {/* Scrolling container */}
            <div
                className="course-stats-track flex items-center gap-6 py-4"
                style={{
                    animation: 'courseStatsLoop 25s linear infinite',
                    width: 'max-content',
                }}
            >
                {duplicatedStats.map((stat, idx) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={idx}
                            className="relative group flex-shrink-0"
                            style={{ width: '160px' }}
                        >
                            {/* Rotated background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-blue-100 rounded-2xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300" />

                            {/* Card */}
                            <div className="relative bg-white rounded-2xl p-5 shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition-all duration-300">
                                {/* Shine effect */}
                                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/60 to-white/0 opacity-0 group-hover:opacity-100 transform -translate-x-full group-hover:translate-x-full transition-all duration-700 ease-in-out rounded-2xl" />

                                <Icon className="w-7 h-7 mx-auto mb-2 text-purple-600 group-hover:scale-110 transition-transform duration-300" />

                                <div
                                    className="bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent mb-1"
                                    style={{
                                        fontFamily: "'Outfit', sans-serif",
                                        fontWeight: 800,
                                        fontSize: '24px',
                                    }}
                                >
                                    {stat.value}
                                </div>

                                <div
                                    className="text-gray-600"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                        fontWeight: 500,
                                        fontSize: '11px',
                                    }}
                                >
                                    {stat.label}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <style>{`
        @keyframes courseStatsLoop {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .course-stats-track:hover {
          animation-play-state: paused;
        }
      `}</style>
        </div>
    );
};

export default CourseStatsLoop;
