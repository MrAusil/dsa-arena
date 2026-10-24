'use client';

import React from 'react';

interface StickmanProps {
  className?: string;
  pose?:
    | 'pointing'
    | 'thinking'
    | 'walking'
    | 'swapping'
    | 'holdingArray'
    | 'usingPointers'
    | 'readingString'
    | 'celebrating'
    | 'teaching'
    | 'confused';
  accentColor?: string;
  label?: string;
  width?: number;
  height?: number;
  mood?: 'happy' | 'curious' | 'surprised' | 'neutral';
}

export const Stickman: React.FC<StickmanProps> = ({
  className = '',
  pose = 'teaching',
  accentColor = '#0799BD',
  label,
  width = 90,
  height = 110,
  mood = 'neutral'
}) => {
  const strokeColor = '#25282B';
  const strokeWidth = 2.4;

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 100 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* POSE: TEACHING / PRESENTING */}
        {pose === 'teaching' && (
          <g className="transition-all duration-300">
            {/* Head */}
            <circle cx="50" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            {/* Eyes */}
            <circle cx="46" cy="22" r="1.5" fill={strokeColor} />
            <circle cx="53" cy="22" r="1.5" fill={strokeColor} />
            {/* Friendly smile */}
            <path d="M 46 27 Q 50 31 54 27" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {/* Torso */}
            <line x1="50" y1="37" x2="50" y2="74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Left Arm: holding teaching pointer/wand */}
            <path d="M 50 48 L 28 42 L 14 30" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            {/* Teaching wand pointer */}
            <line x1="14" y1="30" x2="4" y2="20" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="4" cy="20" r="3" fill={accentColor} />
            {/* Right Arm: resting casually on hip */}
            <path d="M 50 48 L 68 56 L 62 68" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            {/* Legs */}
            <path d="M 50 74 L 38 106 L 30 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 50 74 L 62 106 L 70 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* POSE: POINTING AT CELL */}
        {pose === 'pointing' && (
          <g className="transition-all duration-300">
            <circle cx="45" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="48" cy="22" r="1.5" fill={strokeColor} />
            <circle cx="54" cy="22" r="1.5" fill={strokeColor} />
            <path d="M 48 28 Q 51 30 54 28" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {/* Torso leaning right */}
            <path d="M 46 37 L 48 74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Left arm: Pointing directly right with accent indicator */}
            <path d="M 47 47 L 72 38 L 92 38" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <polygon points="90,34 98,38 90,42" fill={accentColor} />
            {/* Right arm */}
            <path d="M 47 47 L 30 60 L 34 72" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            {/* Legs standing firm */}
            <path d="M 48 74 L 36 106 L 28 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 48 74 L 58 106 L 66 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* POSE: USING TWO POINTERS (Left & Right flags/markers) */}
        {pose === 'usingPointers' && (
          <g className="transition-all duration-300">
            <circle cx="50" cy="22" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="46" cy="20" r="1.5" fill={strokeColor} />
            <circle cx="54" cy="20" r="1.5" fill={strokeColor} />
            <path d="M 47 26 Q 50 28 53 26" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <line x1="50" y1="35" x2="50" y2="72" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Left arm holding Left Pointer (Cyan) */}
            <path d="M 50 45 L 25 40 L 16 28" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <circle cx="16" cy="26" r="7" fill="#E4F3F7" stroke="#0799BD" strokeWidth="1.8" />
            <text x="16" y="30" fontSize="8" fontWeight="bold" fill="#0799BD" textAnchor="middle" fontFamily="monospace">L</text>
            {/* Right arm holding Right Pointer (Coral) */}
            <path d="M 50 45 L 75 40 L 84 28" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <circle cx="84" cy="26" r="7" fill="#FCEBE8" stroke="#F26B5B" strokeWidth="1.8" />
            <text x="84" y="30" fontSize="8" fontWeight="bold" fill="#F26B5B" textAnchor="middle" fontFamily="monospace">R</text>
            {/* Legs wide stance */}
            <path d="M 50 72 L 34 105 L 26 107" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 50 72 L 66 105 L 74 107" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* POSE: SWAPPING ELEMENTS */}
        {pose === 'swapping' && (
          <g className="transition-all duration-300">
            <circle cx="50" cy="22" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="46" cy="20" r="1.5" fill={strokeColor} />
            <circle cx="54" cy="20" r="1.5" fill={strokeColor} />
            {/* Exerted curved mouth */}
            <path d="M 46 27 Q 50 24 54 27" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <line x1="50" y1="35" x2="50" y2="72" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Arms lifting swapped items in circular trajectory */}
            <path d="M 50 46 L 24 38 L 18 48" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 50 46 L 76 38 L 82 48" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            {/* Swapping curve arrows overhead */}
            <path d="M 22 28 Q 50 6 78 28" stroke="#F26B5B" strokeWidth="2" strokeDasharray="3 3" fill="none" />
            <polygon points="76,24 82,29 74,32" fill="#F26B5B" />
            <path d="M 78 58 Q 50 80 22 58" stroke="#0799BD" strokeWidth="2" strokeDasharray="3 3" fill="none" />
            <polygon points="24,62 18,57 26,54" fill="#0799BD" />
            {/* Legs */}
            <path d="M 50 72 L 36 104 L 28 106" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 72 L 64 104 L 72 106" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </g>
        )}

        {/* POSE: HOLDING / INSPECTING ARRAY BLOCK */}
        {pose === 'holdingArray' && (
          <g className="transition-all duration-300">
            <circle cx="50" cy="22" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="47" cy="21" r="1.5" fill={strokeColor} />
            <circle cx="53" cy="21" r="1.5" fill={strokeColor} />
            <path d="M 47 27 Q 50 29 53 27" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <line x1="50" y1="35" x2="50" y2="72" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Both arms holding an array cell */}
            <path d="M 50 46 L 30 54 L 32 64" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 46 L 70 54 L 68 64" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Array Cell box held in hands */}
            <rect x="30" y="52" width="40" height="24" rx="4" fill="#FFFFFF" stroke={accentColor} strokeWidth="2" />
            <text x="50" y="68" fontSize="12" fontWeight="bold" fill={strokeColor} textAnchor="middle" fontFamily="monospace">arr[i]</text>
            {/* Legs */}
            <path d="M 50 72 L 40 105 L 32 107" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 72 L 60 105 L 68 107" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </g>
        )}

        {/* POSE: READING STRING WITH MAGNIFYING GLASS */}
        {pose === 'readingString' && (
          <g className="transition-all duration-300">
            {/* Head tilted forward studying */}
            <circle cx="42" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="46" cy="24" r="1.5" fill={strokeColor} />
            <circle cx="51" cy="24" r="1.5" fill={strokeColor} />
            {/* Torso */}
            <line x1="44" y1="37" x2="48" y2="74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Left Arm holding magnifying glass */}
            <path d="M 45 48 L 64 42 L 72 36" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Magnifying Glass */}
            <circle cx="78" cy="30" r="10" stroke="#495F9F" strokeWidth="2.2" fill="#E9ECF6" fillOpacity="0.4" />
            <line x1="72" y1="36" x2="66" y2="42" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
            {/* Inspected char inside glass */}
            <text x="78" y="34" fontSize="10" fontWeight="bold" fill="#495F9F" textAnchor="middle" fontFamily="monospace">'H'</text>
            {/* Right Arm */}
            <path d="M 45 48 L 30 62 L 32 72" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Legs */}
            <path d="M 48 74 L 38 106 L 30 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 48 74 L 58 106 L 66 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </g>
        )}

        {/* POSE: THINKING / CURIOUS */}
        {pose === 'thinking' && (
          <g className="transition-all duration-300">
            <circle cx="50" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="46" cy="21" r="1.5" fill={strokeColor} />
            <circle cx="53" cy="21" r="1.5" fill={strokeColor} />
            {/* Puzzled mouth line */}
            <line x1="47" y1="28" x2="53" y2="28" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" />
            {/* Question mark thought cloud */}
            <text x="74" y="16" fontSize="14" fontWeight="bold" fill="#F26B5B" fontFamily="sans-serif">?</text>
            <line x1="50" y1="37" x2="50" y2="74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Hand on chin */}
            <path d="M 50 48 L 36 52 L 44 32" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            {/* Other hand on hip */}
            <path d="M 50 48 L 68 56 L 62 68" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            {/* Legs */}
            <path d="M 50 74 L 40 106 L 32 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 74 L 60 106 L 68 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </g>
        )}

        {/* POSE: WALKING / STEPPING (For linear array traversal) */}
        {pose === 'walking' && (
          <g className="transition-all duration-300">
            <circle cx="54" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="58" cy="22" r="1.5" fill={strokeColor} />
            <path d="M 55 28 Q 58 30 62 27" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <line x1="52" y1="37" x2="48" y2="74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Arms swinging in walk motion */}
            <path d="M 51 47 L 68 58 L 74 52" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 51 47 L 34 56 L 28 66" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Legs strides */}
            <path d="M 48 74 L 32 94 L 20 104" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 48 74 L 64 94 L 78 104" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* POSE: CELEBRATING */}
        {pose === 'celebrating' && (
          <g className="transition-all duration-300">
            <circle cx="50" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            <circle cx="46" cy="21" r="1.5" fill={strokeColor} />
            <circle cx="54" cy="21" r="1.5" fill={strokeColor} />
            <path d="M 45 26 Q 50 33 55 26" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <line x1="50" y1="37" x2="50" y2="74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Arms thrown high in victory */}
            <path d="M 50 48 L 26 28 L 16 14" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 48 L 74 28 L 84 14" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Confetti sparks */}
            <circle cx="16" cy="8" r="2.5" fill="#F26B5B" />
            <circle cx="84" cy="8" r="2.5" fill="#0799BD" />
            <circle cx="50" cy="4" r="2.5" fill="#495F9F" />
            {/* Jumping legs */}
            <path d="M 50 74 L 36 96 L 24 94" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 50 74 L 64 96 L 76 94" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* POSE: CONFUSED / BUG DETECTED */}
        {pose === 'confused' && (
          <g className="transition-all duration-300">
            <circle cx="50" cy="24" r="13" stroke={strokeColor} strokeWidth={strokeWidth} fill="#FFFFFF" />
            {/* Cross eyes or confused brow */}
            <path d="M 44 20 L 48 24" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M 48 20 L 44 24" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M 52 20 L 56 24" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M 56 20 L 52 24" stroke={strokeColor} strokeWidth="1.5" />
            <path d="M 46 29 Q 50 26 54 29" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" fill="none" />
            <line x1="50" y1="37" x2="50" y2="74" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            {/* Scratching head */}
            <path d="M 50 48 L 68 40 L 58 14" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 50 48 L 30 60 L 32 72" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 74 L 40 106 L 32 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
            <path d="M 50 74 L 60 106 L 68 108" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
          </g>
        )}
      </svg>

      {label && (
        <span className="mt-1 text-[11px] font-mono font-medium text-[#647084] tracking-tight bg-white/80 px-2 py-0.5 rounded-full border border-[#DFE4DA]">
          {label}
        </span>
      )}
    </div>
  );
};
