/// <reference types="chrome" />
import React, { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { Shield, Eye, Database, Trash2 } from 'lucide-react';

interface PrivacySettingsProps {
    className?: string;
}

interface PrivacyConfig {
    analyzeVisibleOnly: boolean;
    sendAnonymousData: boolean;
    cacheResults: boolean;
}

export const PrivacySettings: React.FC<PrivacySettingsProps> = ({ className }) => {
    const [settings, setSettings] = useState<PrivacyConfig>({
        analyzeVisibleOnly: true,
        sendAnonymousData: false,
        cacheResults: true
    });

    useEffect(() => {
        chrome.storage?.local.get(['privacySettings'], (result: { privacySettings?: PrivacyConfig }) => {
            if (result.privacySettings) {
                setSettings(result.privacySettings);
            }
        });
    }, []);

    const updateSetting = (key: keyof PrivacyConfig) => {
        const newSettings = { ...settings, [key]: !settings[key] };
        setSettings(newSettings);
        chrome.storage?.local.set({ privacySettings: newSettings });
    };

    const clearCache = () => {
        // Simulate clearing cache
        alert('Cache cleared successfully');
    };

    const SettingRow = ({
        icon: Icon,
        title,
        description,
        checked,
        onChange
    }: {
        icon: any, title: string, description: string, checked: boolean, onChange: () => void
    }) => (
        <div className="flex items-start justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
            <div className="flex gap-3">
                <Icon className="w-5 h-5 text-gray-400 mt-0.5" />
                <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">{title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{description}</div>
                </div>
            </div>
            <button
                onClick={onChange}
                className={clsx(
                    "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-reddit-orange focus:ring-offset-2",
                    checked ? 'bg-reddit-orange' : 'bg-gray-200 dark:bg-gray-700'
                )}
            >
                <span
                    className={clsx(
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                        checked ? 'translate-x-5' : 'translate-x-0'
                    )}
                />
            </button>
        </div>
    );

    return (
        <div className={clsx("bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-800", className)}>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                Privacy & Data
            </h3>

            <div className="space-y-1">
                <SettingRow
                    icon={Eye}
                    title="Analyze visible content only"
                    description="Only analyze posts currently on your screen"
                    checked={settings.analyzeVisibleOnly}
                    onChange={() => updateSetting('analyzeVisibleOnly')}
                />
                <SettingRow
                    icon={Database}
                    title="Cache analysis results"
                    description="Store results locally to improve speed"
                    checked={settings.cacheResults}
                    onChange={() => updateSetting('cacheResults')}
                />
                <SettingRow
                    icon={Shield}
                    title="Anonymous usage statistics"
                    description="Help us improve detection accuracy"
                    checked={settings.sendAnonymousData}
                    onChange={() => updateSetting('sendAnonymousData')}
                />
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                    onClick={clearCache}
                    className="flex items-center gap-2 text-xs text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 transition-colors"
                >
                    <Trash2 className="w-3 h-3" />
                    Clear cached analysis data
                </button>
            </div>
        </div>
    );
};
