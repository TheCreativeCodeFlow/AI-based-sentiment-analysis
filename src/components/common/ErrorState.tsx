import React from 'react';
import { AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

interface ErrorStateProps {
    message: string;
    onRetry?: () => void;
    className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry, className }) => {
    return (
        <div className={clsx("flex flex-col items-center justify-center p-6 text-center animate-fade-in", className)}>
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mb-3">
                <AlertCircle className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                Analysis Failed
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 max-w-[200px]">
                {message}
            </p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                    Try Again
                </button>
            )}
        </div>
    );
};
