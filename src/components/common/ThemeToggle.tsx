import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { clsx } from 'clsx';
import { useTheme } from '../../hooks/useTheme';
import type { Theme } from '../../types';

interface ThemeToggleProps {
    className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
    const { theme, setTheme } = useTheme();

    const options: { value: Theme; icon: any; label: string }[] = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'auto', icon: Monitor, label: 'Auto' },
        { value: 'dark', icon: Moon, label: 'Dark' },
    ];

    return (
        <div className={clsx("flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg", className)}>
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => setTheme(option.value)}
                    className={clsx(
                        "flex-1 flex items-center justify-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                        theme === option.value
                            ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                            : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                    )}
                    title={`Switch to ${option.label} theme`}
                >
                    <option.icon className="w-3.5 h-3.5" />
                    {option.label}
                </button>
            ))}
        </div>
    );
};
