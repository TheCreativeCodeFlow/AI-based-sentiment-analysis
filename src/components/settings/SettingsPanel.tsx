import React from 'react';
import { clsx } from 'clsx';
import { Github, Heart } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';
import { ApiKeyInput } from './ApiKeyInput';
import { PrivacySettings } from './PrivacySettings';

export const SettingsPanel: React.FC = () => {
    return (
        <div className={clsx(
            "w-[350px] min-h-[500px] flex flex-col font-sans transition-colors",
            "bg-gray-50 dark:bg-gray-900"
        )}>
            {/* Header */}
            <header className="px-4 py-3 bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-reddit-orange rounded-lg flex items-center justify-center text-white">
                        <span className="font-bold text-lg">AI</span>
                    </div>
                    <h1 className="font-bold text-gray-900 dark:text-white">Sentiment AI</h1>
                </div>
                <ThemeToggle />
            </header>

            {/* Content */}
            <main className="flex-1 p-4 space-y-4 overflow-y-auto">
                <section className="space-y-2">
                    <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 pl-1">
                        Configuration
                    </h2>
                    <div className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-sm border border-gray-100 dark:border-gray-800">
                        <ApiKeyInput />
                    </div>
                </section>

                <section className="space-y-2">
                    <PrivacySettings />
                </section>

                <section className="text-center pt-4">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                        Version 1.0.0 • <a href="#" className="hover:text-reddit-orange">Changelog</a>
                    </p>
                    <div className="flex justify-center gap-4">
                        <a href="#" className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                            <Github className="w-5 h-5" />
                        </a>
                        <a href="#" className="p-2 text-gray-400 hover:text-reddit-orange transition-colors">
                            <Heart className="w-5 h-5" />
                        </a>
                    </div>
                </section>
            </main>
        </div>
    );
};
