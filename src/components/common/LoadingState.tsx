import React from 'react';
import { clsx } from 'clsx';

interface LoadingStateProps {
    variant?: 'skeleton-badge' | 'skeleton-panel' | 'spinner' | 'progress';
    size?: 'sm' | 'md' | 'lg';
    progress?: number;
    text?: string;
    className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
    variant = 'spinner',
    size = 'md',
    text,
    className
}) => {

    if (variant === 'skeleton-badge') {
        return (
            <div className={clsx("h-9 w-32 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse", className)} />
        );
    }

    if (variant === 'skeleton-panel') {
        return (
            <div className={clsx("flex flex-col gap-4 animate-pulse p-4", className)}>
                <div className="h-8 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-48 w-full bg-gray-200 dark:bg-gray-700 rounded-xl" />
                <div className="space-y-2">
                    <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-4 w-4/6 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>
            </div>
        );
    }

    const sizeClasses = {
        sm: "w-4 h-4 border-2",
        md: "w-6 h-6 border-2",
        lg: "w-8 h-8 border-3"
    };

    return (
        <div className={clsx("flex flex-col items-center gap-2", className)}>
            <div
                className={clsx(
                    "rounded-full border-gray-200 dark:border-gray-700 border-t-reddit-orange animate-spin",
                    sizeClasses[size]
                )}
            />
            {text && <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{text}</span>}
        </div>
    );
};
