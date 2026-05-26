import { create } from 'zustand';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface ChatState {
    messages: Message[];
    isTyping: boolean;

    // Actions
    addMessage: (role: 'user' | 'assistant', content: string) => void;
    setTyping: (isTyping: boolean) => void;
    clearMessages: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
    messages: [],
    isTyping: false,

    addMessage: (role, content) => set((state) => ({
        messages: [...state.messages, {
            id: crypto.randomUUID(),
            role,
            content,
            timestamp: new Date()
        }]
    })),

    setTyping: (isTyping) => set({ isTyping }),
    clearMessages: () => set({ messages: [] })
}));
