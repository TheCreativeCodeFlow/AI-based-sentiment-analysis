import React, { useState } from 'react';
import { clsx } from 'clsx';
import { useSentimentAnalysis } from '../../hooks/useSentimentAnalysis';
import type { RedditPost } from '../../types';
import { LoadingState } from '../common/LoadingState';

interface SentimentBadgeProps {
    post: RedditPost;
    onClick?: () => void;
}

export const SentimentBadge: React.FC<SentimentBadgeProps> = ({ post, onClick }) => {
    const { sentiment, loading, error, analyze } = useSentimentAnalysis(post);
    const [hovered, setHovered] = useState(false);

    // Auto-analyze on mount (or visibility) could go here
    // For now, we trigger on hover if not analyzed? Or just show placeholder.
    // Implementation plan said: Fade in on page load. 
    // Let's assume useSentimentAnalysis starts analysis or we call it.
    // For demo, we might want to call analyze on hover if not done, or immediately.
    // But `useSentimentAnalysis` (mock) likely runs immediately or we need to trigger it.
    // The hook usually returns `analyze` function.
    // Let's trigger analyze on mount for "visible" posts as per plan, but here just simplistic:

    React.useEffect(() => {
        // Simulate intersection observer trigger or just run
        const timer = setTimeout(() => {
            if (!sentiment && !loading && !error) {
                analyze(post);
            }
        }, 1000 + Math.random() * 2000); // Stagger
        return () => clearTimeout(timer);
    }, [analyze, post, sentiment, loading, error]);

    if (loading) return <LoadingState variant="skeleton-badge" />;
    if (error) return null; // Hide on error or show small warning? sticking to null for cleanliness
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
                        strokeDasharray="62.83" // 2 * pi * 10
                        strokeDashoffset={62.83 - (62.83 * Math.max(positive, negative, neutral)) / 100}
                        className={clsx(ringColorMap[label], "transition-all duration-1000 ease-out")}
                    />
                </svg>
            </div>

            <span className="text-xs font-bold capitalize">
                {hovered ? `${Math.max(positive, negative, neutral)}%` : label}
            </span>

            {/* Hover Preview could go here as absolute pos if needed, but DetailPanel is better */}
        </div>
    );
};
