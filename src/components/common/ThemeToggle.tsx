import React, { useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { clsx } from 'clsx';
import { useSettingsStore } from '../../store/settingsStore';

interface ThemeToggleProps {
    className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
    const theme = useSettingsStore(state => state.theme);
    const setTheme = useSettingsStore(state => state.setTheme);
    const loadSettings = useSettingsStore(state => state.loadSettings);

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);

    // Apply theme side-effect
    useEffect(() => {
        const root = document.documentElement;
        const isDark =
            theme === 'dark' ||
            (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    const options = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'auto', icon: Monitor, label: 'Auto' },
        { value: 'dark', icon: Moon, label: 'Dark' },
    ] as const;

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
