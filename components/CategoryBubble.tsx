import React from 'react';
import { Category } from '../types';

interface CategoryBubbleProps {
  category: Category;
  className?: string;
  isMobile?: boolean;
}

const CategoryBubble: React.FC<CategoryBubbleProps> = ({ category, className = '', isMobile = false }) => {
  // Config
  const sizeClass = isMobile ? 'w-32 h-32' : 'w-40 h-40';
  const radius = 46;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  // Make the ring look more complete and professional (75% to 85% filled)
  const fillPercentage = 0.85; 
  const strokeLength = fillPercentage * circumference;
  const gapLength = circumference - strokeLength;

  return (
    <div className={`relative ${sizeClass} ${className} group cursor-pointer select-none`}>
      
      {/* Container for proper layering */}
      <div className="absolute inset-0 rounded-full">
        
        {/* SVG Progress Ring - Rotated for aesthetic start point */}
        <svg
          className="absolute inset-[-4px] w-[calc(100%+8px)] h-[calc(100%+8px)] -rotate-90 drop-shadow-md z-20 pointer-events-none text-[#02a95c]"
          viewBox="0 0 100 100"
        >
          {/* Track */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="white"
            strokeWidth={strokeWidth}
            className="opacity-50"
          />
          {/* Progress */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${strokeLength} ${gapLength}`}
            strokeDashoffset={-20} // Slight rotation
          />
        </svg>

        {/* Image - High Quality Avatar Look */}
        <div className="absolute inset-0 rounded-full overflow-hidden border-[3px] border-white shadow-inner z-10 bg-gray-100">
          <img 
            src={category.image} 
            alt={category.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* Tag Label - Floating Pill */}
        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-30">
          <div className="bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-bold px-4 py-1.5 rounded-full shadow-[0_2px_8px_rgba(0,0,0,0.12)] border border-gray-100 whitespace-nowrap group-hover:bg-[#02a95c] group-hover:text-white group-hover:border-[#02a95c] transition-colors duration-300">
            {category.name}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CategoryBubble;