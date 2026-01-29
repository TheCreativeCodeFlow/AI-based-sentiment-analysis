/// <reference types="chrome" />
import { useState, useEffect } from 'react';
import type { Theme } from '../types';

export const useTheme = () => {
    const [theme, setThemeState] = useState<Theme>(() => {
        return 'auto';
    });

    const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>('light');

    const applyTheme = (newTheme: Theme) => {
        const isDark =
            newTheme === 'dark' ||
            (newTheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

        setEffectiveTheme(isDark ? 'dark' : 'light');

        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    useEffect(() => {
        // Load saved theme
        if (chrome.storage?.local) {
            chrome.storage.local.get(['theme'], (result: { theme?: Theme }) => {
                if (result.theme) {
                    setThemeState(result.theme);
                    applyTheme(result.theme);
                } else {
                    applyTheme('auto');
                }
            });
        } else {
            applyTheme('auto');
        }

        // Listen for system changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
            if (theme === 'auto') {
                applyTheme('auto');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [theme]);

    const setTheme = (newTheme: Theme) => {
        setThemeState(newTheme);
        applyTheme(newTheme);
        if (chrome.storage?.local) {
            chrome.storage.local.set({ theme: newTheme });
        }
    };

    return { theme, effectiveTheme, setTheme };
};
