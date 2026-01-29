import React from 'react';
import { clsx } from 'clsx';

interface ConfidenceIndicatorProps {
    confidence: number;
    label?: string;
    className?: string;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({
    confidence,
    label = "AI Confidence",
    className
}) => {
    // Determine color based on confidence
    const getColor = (score: number) => {
        if (score >= 80) return 'bg-gradient-to-r from-emerald-500 to-emerald-400';
        if (score >= 60) return 'bg-gradient-to-r from-yellow-500 to-yellow-400';
        return 'bg-gradient-to-r from-red-500 to-red-400';
    };

    return (
        <div className={clsx("w-full", className)}>
            <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{label}</span>
                <span className="text-xs font-bold text-gray-900 dark:text-white">{confidence}%</span>
            </div>
            <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                    className={clsx("h-full rounded-full transition-all duration-500 ease-out", getColor(confidence))}
                    style={{ width: `${confidence}%` }}
                />
            </div>
        </div>
    );
};
