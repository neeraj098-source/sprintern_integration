import React, { useEffect, useRef, useState } from 'react';

interface GradualBlurProps {
  target?: 'parent' | 'sibling';
  position?: 'top' | 'bottom' | 'left' | 'right';
  height?: string;
  width?: string;
  strength?: number;
  divCount?: number;
  curve?: 'linear' | 'bezier' | 'ease-in' | 'ease-out';
  exponential?: boolean;
  opacity?: number;
  className?: string;
}

const GradualBlur: React.FC<GradualBlurProps> = ({
  target = 'parent',
  position = 'bottom',
  height = '7rem',
  width = '100%',
  strength = 2,
  divCount = 5,
  curve = 'bezier',
  exponential = false,
  opacity = 1,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: '100%', height: '100%' });

  useEffect(() => {
    if (containerRef.current && target === 'parent') {
      const parent = containerRef.current.parentElement;
      if (parent) {
        const updateDimensions = () => {
          setDimensions({
            width: `${parent.offsetWidth}px`,
            height: `${parent.offsetHeight}px`,
          });
        };
        updateDimensions();
        window.addEventListener('resize', updateDimensions);
        return () => window.removeEventListener('resize', updateDimensions);
      }
    }
  }, [target]);

  const getBlurValue = (index: number): number => {
    const ratio = index / divCount;
    if (exponential) {
      return Math.pow(ratio, 2) * strength;
    }
    return ratio * strength;
  };

  const getOpacityValue = (index: number): number => {
    const ratio = index / divCount;
    if (curve === 'bezier') {
      // Cubic bezier approximation
      const t = ratio;
      return (3 * Math.pow(1 - t, 2) * t * 0.5 + 3 * (1 - t) * Math.pow(t, 2) * 0.8 + Math.pow(t, 3)) * opacity;
    } else if (curve === 'ease-in') {
      return Math.pow(ratio, 2) * opacity;
    } else if (curve === 'ease-out') {
      return (1 - Math.pow(1 - ratio, 2)) * opacity;
    }
    return ratio * opacity;
  };

  const isVertical = position === 'top' || position === 'bottom';
  const blurDivs = Array.from({ length: divCount }, (_, i) => i);

  const containerStyle: React.CSSProperties = {
    position: 'absolute',
    pointerEvents: 'none',
    ...(position === 'bottom' && { bottom: 0, left: 0, right: 0 }),
    ...(position === 'top' && { top: 0, left: 0, right: 0 }),
    ...(position === 'left' && { left: 0, top: 0, bottom: 0 }),
    ...(position === 'right' && { right: 0, top: 0, bottom: 0 }),
    ...(isVertical ? { height, width: '100%' } : { width, height: '100%' }),
    zIndex: 10,
  };

  return (
    <div ref={containerRef} style={containerStyle} className={className}>
      {blurDivs.map((i) => {
        const blurAmount = getBlurValue(i);
        const opacityValue = getOpacityValue(i);
        
        const divStyle: React.CSSProperties = {
          position: 'absolute',
          ...(position === 'bottom' && { 
            bottom: 0, 
            left: 0, 
            right: 0, 
            height: `${(100 / divCount) * (i + 1)}%` 
          }),
          ...(position === 'top' && { 
            top: 0, 
            left: 0, 
            right: 0, 
            height: `${(100 / divCount) * (divCount - i)}%` 
          }),
          ...(position === 'left' && { 
            left: 0, 
            top: 0, 
            bottom: 0, 
            width: `${(100 / divCount) * (divCount - i)}%` 
          }),
          ...(position === 'right' && { 
            right: 0, 
            top: 0, 
            bottom: 0, 
            width: `${(100 / divCount) * (i + 1)}%` 
          }),
          backdropFilter: `blur(${blurAmount}px)`,
          WebkitBackdropFilter: `blur(${blurAmount}px)`,
          opacity: opacityValue,
          backgroundColor: `rgba(255, 255, 255, ${opacityValue * 0.1})`,
        };

        return <div key={i} style={divStyle} />;
      })}
    </div>
  );
};

export default GradualBlur;
