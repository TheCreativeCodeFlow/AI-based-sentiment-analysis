import React, { useState } from 'react';
import { clsx } from 'clsx';
import { Zap, Loader2 } from 'lucide-react';
import { useSentimentAnalysis } from '../../hooks/useSentimentAnalysis';
import type { RedditPost } from '../../types';

interface SentimentBadgeProps {
    post: RedditPost;
    onClick?: () => void;
}

export const SentimentBadge: React.FC<SentimentBadgeProps> = ({ post, onClick }) => {
    const { sentiment, loading, error, analyze } = useSentimentAnalysis(post);
    const [hovered, setHovered] = useState(false);

    // Initial State: Show "Analyze" button
    if (!sentiment && !loading && !error) {
        return (
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    analyze(post);
                }}
                className={clsx(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all duration-300",
                    "bg-gray-100 hover:bg-reddit-orange hover:text-white text-gray-600 border border-gray-200",
                    "dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700 dark:hover:bg-reddit-orange dark:hover:text-white",
                    "shadow-sm hover:shadow-md active:scale-95"
                )}
                title="Analyze sentiment for this post"
            >
                <Zap className="w-3.5 h-3.5" />
                <span>Analyze</span>
            </button>
        );
    }

    // Loading State
    if (loading) {
        return (
            <div className={clsx(
                "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700"
            )}>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-reddit-orange" />
                <span className="text-xs text-gray-500">Analyzing...</span>
            </div>
        );
    }

    // Error State (Optional: allow retry)
    if (error) {
        return (
            <button
                onClick={() => analyze(post)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs border border-red-200 hover:bg-red-100"
            >
                <span>Error. Retry?</span>
            </button>
        );
    }

    // Success (Data) State
    if (!sentiment) return null;

    const { positive, negative, neutral, label } = sentiment;

    const colorMap: Record<string, string> = {
        positive: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-800',
        negative: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800',
        neutral: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700',
    };

    const ringColorMap: Record<string, string> = {
        positive: 'text-green-500',
        negative: 'text-red-500',
        neutral: 'text-gray-500',
    };

    return (
        <div
            className={clsx(
                "cursor-pointer inline-flex items-center gap-2 px-3 py-1 rounded-full border transition-all duration-300 ease-out animate-fade-in hover:scale-105 active:scale-95",
                colorMap[label]
            )}
            onClick={onClick}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            role="button"
            tabIndex={0}
            aria-label={`Sentiment: ${label}, Positive: ${positive}%, Negative: ${negative}%`}
        >
            {/* Mini Donut / Ring */}
            <div className="relative w-5 h-5">
                <svg viewBox="0 0 24 24" className="w-full h-full -rotate-90">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="text-gray-200/50 dark:text-gray-700/50" fill="none" />
                    <circle
                        cx="12" cy="12" r="10"
                        stroke="currentColor" strokeWidth="4"
                        fill="none"
                        strokeDasharray="62.83"
                        strokeDashoffset={62.83 - (62.83 * Math.max(positive, negative, neutral)) / 100}
                        className={clsx(ringColorMap[label], "transition-all duration-1000 ease-out")}
                    />
                </svg>
            </div>

            <span className="text-xs font-bold capitalize">
                {hovered ? `${Math.max(positive, negative, neutral)}%` : label}
            </span>
        </div>
    );
};
