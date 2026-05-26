import { useCallback } from 'react';
import type { RedditPost } from '../types';
import { AnalysisService } from '../utils/analysis-service';
import { useSentimentStore } from '../store/sentimentStore';

export const useSentimentAnalysis = (post: RedditPost | null) => {
    // Select specific state for this post
    const sentiment = useSentimentStore(state => post ? state.results[post.id] : null);
    const loading = useSentimentStore(state => post ? state.loading[post.id] : false);
    const error = useSentimentStore(state => post ? state.errors[post.id] : null);

    // Actions
    const setSentiment = useSentimentStore(state => state.setSentiment);
    const setLoading = useSentimentStore(state => state.setLoading);
    const setError = useSentimentStore(state => state.setError);
    const addToHistory = useSentimentStore(state => state.addToHistory);

    const analyze = useCallback(async (currentPost: RedditPost) => {
        if (!currentPost) return;

        setLoading(currentPost.id, true);
        setError(currentPost.id, null);

        try {
            const result = await AnalysisService.analyzePost(currentPost);
            setSentiment(currentPost.id, result);
            addToHistory(currentPost.id, result);
        } catch (err) {
            const errorObj = err instanceof Error ? err : new Error('Analysis failed');
            setError(currentPost.id, errorObj);
        } finally {
            setLoading(currentPost.id, false);
        }
    }, [setSentiment, setLoading, setError, addToHistory]);

    return { sentiment, loading, error, analyze };
};
