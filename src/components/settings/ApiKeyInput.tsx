/// <reference types="chrome" />
import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Check, X } from 'lucide-react';
import { clsx } from 'clsx';

interface ApiKeyInputProps {
    onSave?: (key: string) => void;
    className?: string;
}

export const ApiKeyInput: React.FC<ApiKeyInputProps> = ({ onSave, className }) => {
    const [apiKey, setApiKey] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

    useEffect(() => {
        chrome.storage?.local.get(['redditApiKey'], (result: { redditApiKey?: string }) => {
            if (result.redditApiKey) {
                setApiKey(result.redditApiKey);
            }
        });
    }, []);

    const handleSave = () => {
        if (!apiKey.trim()) return;

        setStatus('saving');
        // Simulate validation/saving
        setTimeout(() => {
            chrome.storage?.local.set({ redditApiKey: apiKey }, () => {
                setStatus('saved');
                onSave?.(apiKey);
                setTimeout(() => setStatus('idle'), 2000);
            });
        }, 500);
    };

    const handleClear = () => {
        setApiKey('');
        chrome.storage?.local.remove('redditApiKey');
        setStatus('idle');
    };

    return (
        <div className={clsx("w-full", className)}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Reddit API Key (Optional)
            </label>
            <div className="relative flex items-center">
                <input
                    type={isVisible ? 'text' : 'password'}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Enter your API key"
                    className={clsx(
                        "w-full h-10 pl-3 pr-20 rounded-lg border text-sm transition-colors",
                        "bg-white dark:bg-gray-800 text-gray-900 dark:text-white",
                        status === 'error'
                            ? "border-red-500 focus:border-red-600 focus:ring-red-500"
                            : status === 'saved'
                                ? "border-green-500 focus:border-green-600 focus:ring-green-500"
                                : "border-gray-300 dark:border-gray-600 focus:border-reddit-orange dark:focus:border-reddit-orange focus:ring-1 focus:ring-reddit-orange"
                    )}
                />

                <div className="absolute right-2 flex items-center gap-1">
                    {apiKey && (
                        <button onClick={handleClear} className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                            <X className="w-4 h-4" />
                        </button>
                    )}
                    <button
                        onClick={() => setIsVisible(!isVisible)}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                        {isVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            <div className="flex justify-between items-center mt-2">
                <a href="#" className="text-xs text-blue-500 hover:underline">Get API Key</a>
                <button
                    onClick={handleSave}
                    disabled={!apiKey || status === 'saving'}
                    className={clsx(
                        "flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors",
                        status === 'saved'
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : "bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100"
                    )}
                >
                    {status === 'saving' ? 'Saving...' : status === 'saved' ? 'Saved' : 'Save'}
                    {status === 'saved' && <Check className="w-3 h-3" />}
                </button>
            </div>

            <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                API access enables deeper analysis and faster updates.
            </p>
        </div>
    );
};
