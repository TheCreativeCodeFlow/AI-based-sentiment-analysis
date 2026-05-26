export const COLORS = {
    // Sentiment colors
    positive: '#10B981',      // Green
    negative: '#EF4444',      // Red
    neutral: '#6B7280',       // Gray

    // Backgrounds
    background: {
        dark: '#1A1A1B',
        light: '#FFFFFF'
    },

    // Accent
    accent: '#FF4500',        // Reddit orange

    // UI colors
    border: {
        light: '#E5E7EB',
        dark: '#374151'
    },

    text: {
        primary: { light: '#111827', dark: '#F9FAFB' },
        secondary: { light: '#6B7280', dark: '#9CA3AF' }
    }
};

export const SPACING = {
    // Component dimensions
    badge: {
        width: '120px',
        height: '36px',
        borderRadius: '18px'
    },

    panel: {
        width: '400px',
        maxHeight: '600px',
        borderRadius: '12px'
    },

    chat: {
        width: '360px',
        height: '500px',
        borderRadius: '12px'
    },

    // Touch targets
    minTouchTarget: '44px'
};

export const ANIMATIONS = {
    // Timing (ms)
    fadeIn: 300,
    slideIn: 250,
    bounce: 100,
    transition: 200,

    // Easing
    easeOut: 'cubic-bezier(0.33, 1, 0.68, 1)',
    easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)'
};

export const TYPOGRAPHY = {
    fontFamily: {
        sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        mono: '"SF Mono", "Courier New", monospace'
    },

    fontSize: {
        xs: '12px',
        sm: '13px',
        base: '14px',
        lg: '16px',
        xl: '18px',
        '2xl': '24px'
    }
};

export const BREAKPOINTS = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
};
