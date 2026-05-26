import type { RedditPost, SentimentData } from '../types';

export class AnalysisService {
    static async analyzePost(post: RedditPost): Promise<SentimentData> {
        // Mock analysis - simulate delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Deterministic mock based on title length
        const isPositive = post.title.length % 2 === 0;

        return {
            positive: isPositive ? 75 : 20,
            negative: isPositive ? 10 : 65,
            neutral: 15,
            confidence: 85,
            label: isPositive ? 'positive' : 'negative',
            signals: {
                text: {
                    sentiment: isPositive ? 'positive' : 'negative',
                    weight: 0.7,
                    sample: post.title,
                    score: isPositive ? 0.8 : -0.6,
                    confidence: 0.9
                },
                emoji: {
                    sentiment: 'neutral',
                    emojis: ['🚀', '📈'],
                    weight: 0.1,
                    confidence: 0.5
                },
                image: undefined
            },
            timestamp: new Date()
        };
    }
}
