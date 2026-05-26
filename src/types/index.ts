export interface SentimentData {
    positive: number;      // 0-100
    negative: number;      // 0-100
    neutral: number;       // 0-100
    confidence: number;    // 0-100
    label: 'positive' | 'negative' | 'neutral';
    signals: {
        text: TextSentiment;
        emoji: EmojiSentiment;
        image?: ImageSentiment;
    };
    timestamp: Date;
}

export interface TextSentiment {
    sentiment: 'positive' | 'negative' | 'neutral';
    score: number;         // -1 to 1
    confidence: number;    // 0-1
    weight: number;        // 0-1
    sample: string;
}

export interface EmojiSentiment {
    sentiment: 'positive' | 'negative' | 'neutral';
    emojis: string[];
    weight: number;
    confidence: number;
}

export interface ImageSentiment {
    emotion: 'joy' | 'anger' | 'sadness' | 'neutral' | 'surprise';
    sentiment: 'positive' | 'negative' | 'neutral';
    confidence: number;
    weight: number;
    thumbnailUrl: string;
}

export interface RedditPost {
    id: string;
    title: string;
    body: string;
    author: string;
    subreddit: string;
    url: string;
    permalink: string;
    timestamp: Date;
    upvotes: number;
    commentCount: number;
    element: HTMLElement;
}

export interface RedditComment {
    id: string;
    postId: string;
    author: string;
    body: string;
    timestamp: Date;
    upvotes: number;
    depth: number;
}

export const RedditLayout = {
    Classic: 'classic',
    New: 'new',
    Mobile: 'mobile'
} as const;

export type RedditLayout = typeof RedditLayout[keyof typeof RedditLayout];

export interface Settings {
    theme: 'light' | 'dark' | 'auto';
    apiMode: boolean;
    apiKey: string;
    cacheEnabled: boolean;
    anonymousUsage: boolean;
    animations: {
        confetti: boolean;
        shake: boolean;
        reducedMotion: boolean;
    };
}

export type Theme = 'light' | 'dark' | 'auto';
