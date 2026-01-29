import React from 'react';
import { clsx } from 'clsx';

interface TypingIndicatorProps {
    className?: string;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ className }) => {
    return (
        <div className={clsx("flex items-center gap-1 p-3 bg-gray-100 dark:bg-gray-800 rounded-bl-none rounded-2xl w-fit", className)}>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        </div>
    );
};
