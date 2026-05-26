import { create } from 'zustand';

interface SettingsState {
    theme: 'light' | 'dark' | 'auto';
    apiMode: boolean;
    apiKey: string;
    cacheEnabled: boolean;
    anonymousUsage: boolean;

    // Actions
    setTheme: (theme: 'light' | 'dark' | 'auto') => void;
    setApiMode: (enabled: boolean) => void;
    setApiKey: (key: string) => void;
    toggleCache: () => void;
    toggleAnonymousUsage: () => void;

    // Persistence
    loadSettings: () => Promise<void>;
    saveSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
    theme: 'auto',
    apiMode: false,
    apiKey: '',
    cacheEnabled: true,
    anonymousUsage: false,

    setTheme: (theme) => {
        set({ theme });
        get().saveSettings();
    },

    setApiMode: (enabled) => {
        set({ apiMode: enabled });
        get().saveSettings();
    },

    setApiKey: (key) => {
        set({ apiKey: key });
        get().saveSettings();
    },

    toggleCache: () => {
        set((state) => ({ cacheEnabled: !state.cacheEnabled }));
        get().saveSettings();
    },

    toggleAnonymousUsage: () => {
        set((state) => ({ anonymousUsage: !state.anonymousUsage }));
        get().saveSettings();
    },

    loadSettings: async () => {
        // Avoid error in non-extension environment
        if (typeof chrome === 'undefined' || !chrome.storage) return;

        const settings = await chrome.storage.local.get([
            'theme', 'apiMode', 'apiKey', 'cacheEnabled', 'anonymousUsage'
        ]);
        set(settings as Partial<SettingsState>);
    },

    saveSettings: async () => {
        const { theme, apiMode, apiKey, cacheEnabled, anonymousUsage } = get();
        if (typeof chrome !== 'undefined' && chrome.storage) {
            await chrome.storage.local.set({
                theme, apiMode, apiKey, cacheEnabled, anonymousUsage
            });
        }
    }
}));
