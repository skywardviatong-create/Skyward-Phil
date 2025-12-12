import React from 'react';

interface ProgressBarProps {
    current: number;
    total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
    const progress = (current / total) * 100;
    
    let gradientClass = 'bg-gradient-to-r from-purple-500 to-violet-500';
    if (progress > 33) gradientClass = 'bg-gradient-to-r from-pink-500 to-rose-400';
    if (progress > 66) gradientClass = 'bg-gradient-to-r from-amber-500 to-yellow-400';

    return (
        <div className="mb-8 animate-fade-in-up">
            <div className="text-center text-sm text-gray-300 mb-2">
                <span className="font-semibold text-lavender">Câu {current}</span> / {total}
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div 
                    className={`h-full rounded-full transition-all duration-500 ease-out relative ${gradientClass}`}
                    style={{ width: `${progress}%` }}
                >
                   <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
                </div>
            </div>
        </div>
    );
};

export default ProgressBar;