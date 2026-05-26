import type { RedditPost } from '../types';

type PostCallback = (posts: RedditPost[]) => void;

export class DOMObserver {
    private observer: MutationObserver | null = null;
    private processedIds = new Set<string>();
    private debounceTimer: ReturnType<typeof setTimeout> | null = null;
    private isObserving = false;
    private onNewPosts: PostCallback;

    constructor(onNewPosts: PostCallback) {
        this.onNewPosts = onNewPosts;
    }

    start() {
        if (this.isObserving) return;

        console.log('Starting DOM Observer...');
        this.observer = new MutationObserver((mutations) => this.handleMutations(mutations));

        this.observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        // Initial scan
        this.scan();
        this.isObserving = true;
    }

    stop() {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
        this.isObserving = false;
    }

    private handleMutations(_mutations: MutationRecord[]) {
        if (this.debounceTimer) clearTimeout(this.debounceTimer);

        this.debounceTimer = setTimeout(() => {
            this.scan();
        }, 500);
    }

    private scan() {
        const posts: RedditPost[] = [];

        // Selector strategy for different Reddit layouts
        const selectors = [
            'shreddit-post',           // Newest (2023+)
            'div[data-click-id="body"]', // Newer (2018+)
            '.thing'                   // Old Reddit
        ];

        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                const id = element.id || element.getAttribute('id') || Math.random().toString(36).substr(2, 9);

                if (!this.processedIds.has(id)) {
                    // Extract basic info
                    let title = '';
                    let author = '';
                    let subreddit = '';
                    let permalink = '';

                    // Extraction logic depends on layout... simplified for now
                    if (element.tagName === 'SHREDDIT-POST') {
                        title = element.getAttribute('post-title') || '';
                        author = element.getAttribute('author') || '';
                        subreddit = element.getAttribute('subreddit-prefixed-name') || '';
                        permalink = element.getAttribute('permalink') || '';
                    } else {
                        // Fallback extraction
                        title = element.querySelector('h3')?.textContent || '';
                        author = element.querySelector('a[href*="/user/"]')?.textContent || '';
                    }

                    if (title) {
                        this.processedIds.add(id);
                        posts.push({
                            id,
                            title,
                            author,
                            subreddit,
                            permalink: permalink.startsWith('http') ? permalink : `https://www.reddit.com${permalink}`,
                            timestamp: new Date(),
                            body: '',
                            url: permalink.startsWith('http') ? permalink : `https://www.reddit.com${permalink}`,
                            upvotes: 0,
                            commentCount: 0,
                            element: element as HTMLElement
                        });
                    }
                }
            });
        });

        if (posts.length > 0) {
            this.onNewPosts(posts);
        }
    }
}
