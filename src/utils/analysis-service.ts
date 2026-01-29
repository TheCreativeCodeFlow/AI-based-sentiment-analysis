import type { SentimentData, RedditPost } from '../types';

const MOCK_DELAY = 800;

export const AnalysisService = {
    analyzePost: async (post: RedditPost): Promise<SentimentData> => {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Deterministic mock based on title length for consistency during dev
                const isPositive = post.title.length % 2 === 0;
                const score = Math.floor(Math.random() * 40) + 60; // 60-100%

                const sentiment: SentimentData = {
                    positive: isPositive ? score : 100 - score,
                    negative: isPositive ? 100 - score : score,
                    neutral: Math.floor(Math.random() * 20),
                    confidence: Math.floor(Math.random() * 30) + 70, // 70-100%
                    label: isPositive ? 'positive' : 'negative',
                    signals: {
                        text: {
                            sentiment: isPositive ? 'positive' : 'negative',
                            weight: 70,
                            sample: post.title.substring(0, 50) + '...'
                        },
                        emoji: null,
                        image: null
                    }
                };

                // Normalize
                const total = sentiment.positive + sentiment.negative + sentiment.neutral;
                sentiment.positive = Math.round((sentiment.positive / total) * 100);
                sentiment.negative = Math.round((sentiment.negative / total) * 100);
                sentiment.neutral = 100 - sentiment.positive - sentiment.negative;

                resolve(sentiment);
            }, MOCK_DELAY);
        });
    }
};
