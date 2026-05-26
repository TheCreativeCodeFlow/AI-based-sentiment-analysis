import { RedditLayout } from '../types';

export { RedditLayout };

export const detectRedditLayout = (): RedditLayout => {
    const hostname = window.location.hostname;
    const userAgent = navigator.userAgent;

    // Check URL
    if (hostname.includes('old.reddit.com')) {
        return RedditLayout.Classic;
    }

    // Check viewport and user agent
    if (
        window.innerWidth < 768 ||
        /Mobile|Android|iPhone/i.test(userAgent)
    ) {
        return RedditLayout.Mobile;
    }

    // Default to New Reddit (www.reddit.com)
    return RedditLayout.New;
};

export const getRedditSelectors = (layout: RedditLayout) => {
    switch (layout) {
        case RedditLayout.Classic:
            return {
                post: '.thing.link',
                title: 'a.title',
                body: '.usertext-body',
                comments: '.comment',
                commentText: '.md'
            };

        case RedditLayout.New:
            return {
                post: 'shreddit-post',
                title: 'a[slot="title"]',
                body: 'div[slot="text-body"]',
                comments: 'shreddit-comment',
                commentText: 'div[slot="comment"]'
            };

        case RedditLayout.Mobile:
            return {
                post: '[data-testid="post-container"]',
                title: 'h3[data-testid="post-title"]',
                body: '[data-click-id="text"]',
                comments: '[data-testid="comment"]',
                commentText: '[data-testid="comment-text"]'
            };
    }
};
