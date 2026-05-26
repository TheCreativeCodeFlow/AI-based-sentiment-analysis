import { create } from 'zustand';
import type { SentimentData } from '../types';

interface SentimentState {
    // Map of postId -> SentimentData
    results: Record<string, SentimentData>;
    loading: Record<string, boolean>;
    errors: Record<string, Error | null>;

    // History (could be flat or specific, keeping flat for now)
    history: Array<{ timestamp: Date; sentiment: SentimentData; postId: string }>;

    // Actions
    setSentiment: (postId: string, data: SentimentData) => void;
    setLoading: (postId: string, isLoading: boolean) => void;
    setError: (postId: string, error: Error | null) => void;

    addToHistory: (postId: string, data: SentimentData) => void;
    clearHistory: () => void;

    // Selectors helpers
    getSentiment: (postId: string) => SentimentData | undefined;
}

export const useSentimentStore = create<SentimentState>((set, get) => ({
    results: {},
    loading: {},
    errors: {},
    history: [],

    setSentiment: (postId, data) => set((state) => ({
        results: { ...state.results, [postId]: data }
    })),

    setLoading: (postId, isLoading) => set((state) => ({
        loading: { ...state.loading, [postId]: isLoading }
    })),

    setError: (postId, error) => set((state) => ({
        errors: { ...state.errors, [postId]: error }
    })),

    addToHistory: (postId, data) => set((state) => ({
        history: [...state.history, { timestamp: new Date(), sentiment: data, postId }]
    })),

    clearHistory: () => set({ history: [] }),

    getSentiment: (postId) => get().results[postId]
}));
