import { useState, useEffect, useCallback } from 'react';
import type { SentimentData, RedditPost } from '../types';
import { AnalysisService } from '../utils/analysis-service';

export const useSentimentAnalysis = (post: RedditPost | null) => {
    const [sentiment, setSentiment] = useState<SentimentData | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    const analyze = useCallback(async (currentPost: RedditPost) => {
        if (!currentPost) return;

        setLoading(true);
        setError(null);

        try {
            const result = await AnalysisService.analyzePost(currentPost);
            setSentiment(result);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Analysis failed'));
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (post) {
            analyze(post);
        }
    }, [post, analyze]);

    return { sentiment, loading, error, analyze };
};
