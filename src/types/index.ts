export interface RedditPost {
    id: string;
    title: string;
    author: string;
    subreddit: string;
    permalink: string;
    created_utc: number;
    element: HTMLElement;
}

export interface SentimentData {
    positive: number;
    negative: number;
    neutral: number;
    confidence: number;
    label: 'positive' | 'negative' | 'neutral';
    signals: {
        text: { sentiment: 'positive' | 'negative' | 'neutral'; weight: number; sample: string };
        emoji: { sentiment: string; emojis: string[]; weight: number } | null;
        image: { sentiment: string; thumbnail: string; weight: number } | null;
    };
}

export type Theme = 'light' | 'dark' | 'auto';
