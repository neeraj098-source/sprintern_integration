import React, { ReactNode } from 'react';

interface LogoItem {
    node?: ReactNode;
    src?: string;
    alt?: string;
    title?: string;
    href?: string;
}

interface LogoLoopProps {
    logos: LogoItem[];
    speed?: number;
    direction?: 'left' | 'right';
    logoHeight?: number;
    gap?: number;
    hoverSpeed?: number;
    scaleOnHover?: boolean;
    fadeOut?: boolean;
    fadeOutColor?: string;
    ariaLabel?: string;
}

const LogoLoop: React.FC<LogoLoopProps> = ({
    logos,
    speed = 60,
    direction = 'left',
    logoHeight = 70,
    gap = 60,
    hoverSpeed = 30,
    scaleOnHover = false,
    fadeOut = false,
    fadeOutColor = '#ffffff',
    ariaLabel = 'Logo carousel',
}) => {
    // Create a duplicated array for seamless loop
    const duplicatedLogos = [...logos, ...logos, ...logos];

    const animationDirection = direction === 'left' ? 'normal' : 'reverse';
    const animationDuration = `${speed}s`;

    return (
        <div
            className="logo-loop-container relative w-full overflow-hidden group"
            style={{ height: `${logoHeight + 20}px` }}
            aria-label={ariaLabel}
        >
            {/* Fade out gradients */}
            {fadeOut && (
                <>
                    <div
                        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
                        style={{
                            background: `linear-gradient(to right, ${fadeOutColor}, transparent)`
                        }}
                    />
                    <div
                        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
                        style={{
                            background: `linear-gradient(to left, ${fadeOutColor}, transparent)`
                        }}
                    />
                </>
            )}

            {/* Scrolling container */}
            <div
                className="logo-loop-track flex items-center absolute"
                style={{
                    animation: `logoLoop ${animationDuration} linear infinite`,
                    animationDirection,
                    gap: `${gap}px`,
                }}
            >
                {duplicatedLogos.map((logo, index) => (
                    <div
                        key={index}
                        className={`logo-item flex-shrink-0 flex items-center justify-center transition-transform duration-300 ${scaleOnHover ? 'hover:scale-110' : ''}`}
                        style={{ height: `${logoHeight}px` }}
                    >
                        {logo.href ? (
                            <a
                                href={logo.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={logo.title || logo.alt}
                                className="flex items-center justify-center"
                            >
                                {logo.node ? (
                                    <span style={{ fontSize: `${logoHeight * 0.6}px` }}>{logo.node}</span>
                                ) : logo.src ? (
                                    <img
                                        src={logo.src}
                                        alt={logo.alt || ''}
                                        style={{ height: `${logoHeight}px`, width: 'auto' }}
                                    />
                                ) : null}
                            </a>
                        ) : (
                            <>
                                {logo.node ? (
                                    <span style={{ fontSize: `${logoHeight * 0.6}px` }}>{logo.node}</span>
                                ) : logo.src ? (
                                    <img
                                        src={logo.src}
                                        alt={logo.alt || ''}
                                        style={{ height: `${logoHeight}px`, width: 'auto' }}
                                    />
                                ) : null}
                            </>
                        )}
                    </div>
                ))}
            </div>

            <style>{`
        @keyframes logoLoop {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        
        .logo-loop-container:hover .logo-loop-track {
          animation-duration: ${hoverSpeed}s;
        }
      `}</style>
        </div>
    );
};

export default LogoLoop;
