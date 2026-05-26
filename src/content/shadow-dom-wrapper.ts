export class ShadowDOMWrapper {
    private rootId: string;
    private shadowRoot: ShadowRoot | null = null;
    private host: HTMLElement | null = null;

    constructor(rootId: string) {
        this.rootId = rootId;
    }

    mount(container: HTMLElement): ShadowRoot {
        // Create host element
        this.host = document.createElement('div');
        this.host.id = this.rootId;

        // Ensure isolation styles
        this.host.style.position = 'absolute';
        this.host.style.top = '0';
        this.host.style.left = '0';
        this.host.style.width = '0';
        this.host.style.height = '0';
        this.host.style.zIndex = '2147483647'; // Max z-index
        this.host.style.pointerEvents = 'none'; // container shouldn't block clicks

        // Attach Shadow DOM
        this.shadowRoot = this.host.attachShadow({ mode: 'open' });

        // Inject styles into Shadow DOM (Tailwind)
        this.injectStyles();

        container.appendChild(this.host);
        return this.shadowRoot;
    }

    private injectStyles() {
        if (!this.shadowRoot) return;

        // Try to find the style sheet injected by Vite/Tailwind
        // In production, it might be a link or style tag
        const styleLink = document.createElement('link');
        styleLink.rel = 'stylesheet';
        // This is tricky in a content script bundled by Vite.
        // Usually, we import the css file in the JS, and Vite injects it into document.head.
        // We need to copy those styles to the shadow root.

        // For development/simpler approach:
        // We can look for style tags in head and clone them.

        const updateStyles = () => {
            const headStyles = document.querySelectorAll('style, link[rel="stylesheet"]');
            headStyles.forEach(style => {
                this.shadowRoot?.appendChild(style.cloneNode(true));
            });
        };

        // Initial copy
        updateStyles();

        // Watch for new styles (e.g. dynamic injection)
        const observer = new MutationObserver(updateStyles);
        observer.observe(document.head, { childList: true, subtree: true });
    }
}
