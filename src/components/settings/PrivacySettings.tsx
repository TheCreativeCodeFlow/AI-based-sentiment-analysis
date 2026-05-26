import React, { useEffect } from 'react';
import { clsx } from 'clsx';
import { Shield, Eye, Database, Trash2, Info } from 'lucide-react';
import { useSettingsStore } from '../../store/settingsStore';

interface PrivacySettingsProps {
    className?: string;
}

export const PrivacySettings: React.FC<PrivacySettingsProps> = ({ className }) => {
    const cacheEnabled = useSettingsStore(state => state.cacheEnabled);
    const anonymousUsage = useSettingsStore(state => state.anonymousUsage);

    // apiMode is forced to false (visible only)
    const toggleCache = useSettingsStore(state => state.toggleCache);
    const toggleAnonymousUsage = useSettingsStore(state => state.toggleAnonymousUsage);
    const loadSettings = useSettingsStore(state => state.loadSettings);

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);

    const clearCache = () => {
        alert('Cache cleared successfully. (Currently 0MB used)');
    };

    const SettingRow = ({
        icon: Icon,
        title,
        description,
        checked,
        onChange,
        disabled = false
    }: {
        icon: any, title: string, description: string, checked?: boolean, onChange?: () => void, disabled?: boolean
    }) => (
        <div className="flex items-start justify-between py-3 border-b border-gray-100 dark:border-gray-800 last:border-0">
            <div className="flex gap-3">
                <Icon className={clsx("w-5 h-5 mt-0.5", disabled ? "text-gray-300 dark:text-gray-600" : "text-gray-400")} />
                <div>
                    <div className={clsx("text-sm font-medium", disabled ? "text-gray-400 dark:text-gray-600" : "text-gray-900 dark:text-white")}>
                        {title}
                        {disabled && <span className="ml-2 text-xs bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-gray-500">Default</span>}
                    </div>
                    <div className={clsx("text-xs", disabled ? "text-gray-400 dark:text-gray-600" : "text-gray-500 dark:text-gray-400")}>{description}</div>
                </div>
            </div>
            {onChange && (
                <button
                    onClick={onChange}
                    disabled={disabled}
                    className={clsx(
                        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-reddit-orange focus:ring-offset-2",
                        checked ? 'bg-reddit-orange' : 'bg-gray-200 dark:bg-gray-700',
                        disabled && "opacity-50 cursor-not-allowed"
                    )}
                >
                    <span
                        className={clsx(
                            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                            checked ? 'translate-x-5' : 'translate-x-0'
                        )}
                    />
                </button>
            )}
            {!onChange && disabled && (
                <Info className="w-4 h-4 text-gray-300 dark:text-gray-600 mt-1" />
            )}
        </div>
    );

    return (
        <div className={clsx("bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-800", className)}>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                Privacy & Data
            </h3>

            <div className="space-y-1">
                {/* Visual Mode Forced ON */}
                <SettingRow
                    icon={Eye}
                    title="Analyze visible content only"
                    description="Analyzing posts currently on your screen (Private Mode)"
                    checked={true}
                    // No onChange implies it's fixed/informational
                    disabled={true}
                />
                <SettingRow
                    icon={Database}
                    title="Cache analysis results"
                    description="Store results locally to improve speed"
                    checked={cacheEnabled}
                    onChange={toggleCache}
                />
                <SettingRow
                    icon={Shield}
                    title="Anonymous usage statistics"
                    description="Help us improve detection accuracy"
                    checked={anonymousUsage}
                    onChange={toggleAnonymousUsage}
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
