import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ExternalLink, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import { useSentimentAnalysis } from '../../hooks/useSentimentAnalysis';
import type { RedditPost } from '../../types';
import { SentimentChart } from './SentimentChart';
import { ConfidenceIndicator } from './ConfidenceIndicator';
import { SignalBreakdown } from './SignalBreakdown';
import { TimelineChart } from './TimelineChart';
import { LoadingState } from '../common/LoadingState';
import { ErrorState } from '../common/ErrorState';

interface DetailPanelProps {
    isOpen: boolean;
    onClose: () => void;
    post: RedditPost | null;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({ isOpen, onClose, post }) => {
    const { sentiment, loading, error, analyze } = useSentimentAnalysis(post);

    // Close on escape
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isOpen, onClose]);

    // Prevent body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <div className="fixed inset-0 z-[99999] flex justify-end">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity opacity-100 animate-fade-in"
                onClick={onClose}
            />

            {/* Panel */}
            <div
                className={clsx(
                    "relative w-full max-w-md h-full bg-white dark:bg-gray-900 shadow-2xl",
                    "transform transition-transform duration-300 ease-out translate-x-0 animate-slide-left",
                    "flex flex-col border-l border-gray-200 dark:border-gray-800"
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur z-10 sticky top-0">
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white truncate pr-4">
                        Analysis Details
                    </h2>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => post && analyze(post)}
                            disabled={loading}
                            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                            title="Refresh Analysis"
                        >
                            <RefreshCw className={clsx("w-5 h-5", loading && "animate-spin")} />
                        </button>
                        <button
                            onClick={onClose}
                            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6">
                    {post && (
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 line-clamp-2">{post.title}</h3>
                            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                                <span>u/{post.author}</span>
                                <span>•</span>
                                <span>r/{post.subreddit}</span>
                                <a href={post.permalink} target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-1 hover:text-reddit-orange">
                                    Open Post <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        </div>
                    )}

                    {loading ? (
                        <LoadingState variant="skeleton-panel" />
                    ) : error ? (
                        <ErrorState message={error.message} onRetry={() => post && analyze(post)} />
                    ) : sentiment ? (
                        <>
                            {/* Main Score - Donut Chart */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Overall Sentiment</h4>
                                <SentimentChart
                                    positive={sentiment.positive}
                                    negative={sentiment.negative}
                                    neutral={sentiment.neutral}
                                    size="lg" // 250px
                                    className="mx-auto"
                                />
                                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                    <ConfidenceIndicator confidence={sentiment.confidence} label="Analysis Confidence" />
                                </div>
                            </div>

                            {/* Breakdown */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Sentiment Signals</h4>
                                <SignalBreakdown signals={sentiment.signals} />
                            </div>

                            {/* Timeline */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
                                <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">Evolution (Timeline)</h4>
                                <TimelineChart height={180} />
                            </div>
                        </>
                    ) : null}
                </div>
            </div>
        </div>,
        document.body
    );
};
