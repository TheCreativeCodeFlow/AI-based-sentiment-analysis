import React, { useState, useRef, useEffect } from 'react';
import { clsx } from 'clsx';
import { MessageSquare, Send, Minus } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { SuggestionChips } from './SuggestionChips';
import { TypingIndicator } from './TypingIndicator';
import type { RedditPost } from '../../types';

interface ChatBotProps {
    currentPost?: RedditPost | null;
}

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

export const ChatBot: React.FC<ChatBotProps> = ({ currentPost }) => {
    const [isOpen, setIsOpen] = useState(false);
    // Use currentPost to initialize or update welcome message context if needed
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'assistant',
            content: currentPost
                ? `Hi! Ready to analyze "${currentPost.title.slice(0, 30)}..."?`
                : 'Hi! I can help you analyze the sentiment of this post. What would you like to know?',
            timestamp: new Date()
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const handleSend = async (text: string) => {
        if (!text.trim()) return;

        const newUserMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: text,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newUserMsg]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const responses = [
                "The overall sentiment appears to be mixed.",
                "Detected significantly positive vibes here!",
                "There's some negativity in the top comments.",
                "It's mostly neutral discussion.",
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            const newAiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: randomResponse,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, newAiMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const handleSuggestion = (text: string) => {
        handleSend(text);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[99998] font-sans">
            <div
                className={clsx(
                    "absolute bottom-0 right-0 w-[360px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800 flex flex-col transition-all duration-300 origin-bottom-right overflow-hidden",
                    isOpen ? "h-[500px] opacity-100 scale-100" : "h-0 opacity-0 scale-90 pointer-events-none"
                )}
            >
                <div className="flex items-center justify-between p-4 bg-reddit-orange text-white">
                    <div className="flex items-center gap-2">
                        <MessageSquare className="w-5 h-5" />
                        <span className="font-bold">Sentiment Assistant</span>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="p-1 hover:bg-white/20 rounded transition-colors"
                    >
                        <Minus className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-950/50">
                    {messages.map(msg => (
                        <MessageBubble key={msg.id} message={msg} />
                    ))}
                    {isTyping && (
                        <div className="flex justify-start mb-4 animate-slide-up">
                            <TypingIndicator />
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                    <SuggestionChips onSelect={handleSuggestion} className="mb-3" />

                    <div className="flex items-center gap-2 relative">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
                            placeholder="Ask about sentiment..."
                            className="w-full pl-4 pr-10 py-2.5 rounded-full bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-950 border focus:border-reddit-orange focus:ring-0 text-sm transition-all"
                        />
                        <button
                            onClick={() => handleSend(inputValue)}
                            disabled={!inputValue.trim()}
                            className="absolute right-2 p-1.5 bg-reddit-orange text-white rounded-full hover:bg-orange-600 disabled:opacity-50 disabled:hover:bg-reddit-orange transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            <button
                onClick={() => setIsOpen(prev => !prev)}
                className={clsx(
                    "flex items-center justify-center w-14 h-14 bg-reddit-orange text-white rounded-full shadow-lg hover:bg-orange-600 hover:scale-105 transition-all duration-300",
                    isOpen ? "opacity-0 pointer-events-none scale-0" : "opacity-100 scale-100"
                )}
            >
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></span>
                <MessageSquare className="w-6 h-6" />
            </button>
        </div>
    );
};
