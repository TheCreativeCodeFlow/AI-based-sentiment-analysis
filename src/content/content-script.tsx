import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/globals.css';
import { DOMObserver } from '../utils/dom-observer';

import { ShadowDOMWrapper } from './shadow-dom-wrapper';
import type { RedditPost } from '../types';

import { SentimentBadge } from '../components/sentiment/SentimentBadge';
import { DetailPanel } from '../components/sentiment/DetailPanel';
import { ChatBot } from '../components/chat/ChatBot';

console.log('Reddit Sentiment Analysis: Content script loaded');

// Main App Component inside Shadow DOM
const App = () => {
    const [panelOpen, setPanelOpen] = useState(false);
    const [selectedPost, setSelectedPost] = useState<RedditPost | null>(null);

    useEffect(() => {
        const handleOpenEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ post: RedditPost }>;
            if (customEvent.detail?.post) {
                setSelectedPost(customEvent.detail.post);
                setPanelOpen(true);
            }
        };

        // Listen on document (bridged from outside)
        document.addEventListener('reddit-sentiment-open-panel', handleOpenEvent);
        return () => {
            document.removeEventListener('reddit-sentiment-open-panel', handleOpenEvent);
        };
    }, []);

    return (
        <div className="font-sans antialiased text-gray-900 dark:text-gray-100 pointer-events-auto">
            {/* Wrap in div to ensure pointer-events-auto applies to children */}
            <DetailPanel
                isOpen={panelOpen}
                onClose={() => setPanelOpen(false)}
                post={selectedPost}
            />
            <ChatBot currentPost={selectedPost} />
        </div>
    );
};

// 1. Detect Layout
// const layout = detectRedditLayout(); // Implemented in utils

// 2. Create Shadow DOM Root for App (Panel/Chat)
const shadowWrapper = new ShadowDOMWrapper('reddit-sentiment-extension-root');
const shadowRoot = shadowWrapper.mount(document.body);

// Render App
const root = createRoot(shadowRoot);
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);


// 3. Handle Badges (Injected into main DOM, or individual shadow roots? 
// Prompt says: "Inject badges for existing posts". Usually best to inject directly 
// or use small shadow roots if styles leak. Let's stick to direct injection for badge 
// but ensure styles are scoped or use the main stylesheet. 
// Given the prompt uses "ShadowDOMWrapper", maybe for the whole app overlay.
// Badges usually live in the content flow.

const handleNewPosts = (posts: RedditPost[]) => {
    posts.forEach(post => {
        if (post.element.querySelector('.reddit-sentiment-badge-root')) return;

        const container = document.createElement('div');
        container.className = 'reddit-sentiment-badge-root inline-block ml-2 align-middle z-10 relative';

        // Find injection target
        let target: Element | null = null;
        if (post.element.tagName === 'SHREDDIT-POST') {
            target = post.element.querySelector('[slot="title"]');
        } else {
            target = post.element.querySelector('h3') || post.element.querySelector('.title');
        }

        if (target) {
            target.after(container);
            const badgeRoot = createRoot(container);
            badgeRoot.render(
                <React.StrictMode>
                    <SentimentBadge
                        post={post}
                        onClick={() => {
                            document.dispatchEvent(new CustomEvent('reddit-sentiment-open-panel', { detail: { post } }));
                        }}
                    />
                </React.StrictMode>
            );
        }
    });
};

const observer = new DOMObserver(handleNewPosts);
observer.start();
