import React from 'react';
import { clsx } from 'clsx';
import { HelpCircle, Smile, TrendingUp, Zap } from 'lucide-react';

interface SuggestionChipsProps {
    onSelect: (text: string) => void;
    className?: string;
}

export const SuggestionChips: React.FC<SuggestionChipsProps> = ({ onSelect, className }) => {
    const suggestions = [
        { id: 'why', text: 'Why is this negative?', icon: HelpCircle },
        { id: 'emotions', text: 'Detect emotions', icon: Smile },
        { id: 'impact', text: 'Viral impact?', icon: TrendingUp },
        { id: 'summary', text: 'TL;DR Sentiment', icon: Zap },
    ];

    return (
        <div className={clsx("flex gap-2 overflow-x-auto py-2 scrollbar-hide", className)}>
            {suggestions.map((chip) => (
                <button
                    key={chip.id}
                    onClick={() => onSelect(chip.text)}
                    className={clsx(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors",
                        "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300",
                        "hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-reddit-orange/50"
                    )}
                >
                    <chip.icon className="w-3 h-3" />
                    {chip.text}
                </button>
            ))}
        </div>
    );
};
