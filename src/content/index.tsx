import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles/globals.css';
import { DOMObserver } from '../utils/dom-observer';
import type { RedditPost } from '../types';
import { SentimentBadge } from '../components/sentiment/SentimentBadge';
import { DetailPanel } from '../components/sentiment/DetailPanel';

console.log('Reddit Sentiment Analysis: Content script loaded');

import { ChatBot } from '../components/chat/ChatBot';

// Main App Container to manage global state (Panel)
const ContentApp = () => {
    const [panelOpen, setPanelOpen] = useState(false);
    const [selectedPost, setSelectedPost] = useState<RedditPost | null>(null);

    const openPanel = (post: RedditPost) => {
        setSelectedPost(post);
        setPanelOpen(true);
    };

    useEffect(() => {
        const handleOpenEvent = (e: Event) => {
            const customEvent = e as CustomEvent<{ post: RedditPost }>;
            if (customEvent.detail?.post) {
                openPanel(customEvent.detail.post);
            }
        };

        document.addEventListener('reddit-sentiment-open-panel', handleOpenEvent);
        return () => {
            document.removeEventListener('reddit-sentiment-open-panel', handleOpenEvent);
        };
    }, []);

    return (
        <>
            <DetailPanel
                isOpen={panelOpen}
                onClose={() => setPanelOpen(false)}
                post={selectedPost}
            />
            <ChatBot currentPost={selectedPost} />
        </>
    );
};

// Mount the main app (for the panel)
const appContainer = document.createElement('div');
appContainer.id = 'reddit-sentiment-app-root';
document.body.appendChild(appContainer);
const appRoot = createRoot(appContainer);
appRoot.render(<ContentApp />);


const handleNewPosts = (posts: RedditPost[]) => {
    // console.log(`Analyzing ${posts.length} new posts`);

    posts.forEach(post => {
        // Prevent double injection
        if (post.element.querySelector('.reddit-sentiment-badge-root')) return;

        const container = document.createElement('div');
        container.className = 'reddit-sentiment-badge-root inline-block ml-2 align-middle';

        // Determine injection point based on layout
        let target: Element | null = null;

        // 1. Shreddit (Newest)
        if (post.element.tagName.toLowerCase() === 'shreddit-post') {
            target = post.element.querySelector('[slot="title"]') || post.element.querySelector('h3');
        }
        // 2. Newer Reddit
        else if (post.element.querySelector('div[data-click-id="body"]')) {
            target = post.element.querySelector('h3') || post.element.querySelector('div[data-adclick-location="title"]');
        }
        // 3. Old Reddit
        else if (post.element.classList.contains('thing')) {
            target = post.element.querySelector('p.title');
        }

        if (target) {
            target.after(container);
            const root = createRoot(container);
            root.render(
                <React.StrictMode>
                    <SentimentBadge
                        post={post}
                        onClick={() => {
                            // Dispatch event to open panel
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

window.addEventListener('unload', () => {
    observer.stop();
});
