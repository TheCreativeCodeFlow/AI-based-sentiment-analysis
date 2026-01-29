import React from 'react';
import { clsx } from 'clsx';
import { Bot, User } from 'lucide-react';

interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface MessageBubbleProps {
    message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
    const isUser = message.role === 'user';

    return (
        <div className={clsx("flex w-full mb-4 animate-slide-up", isUser ? "justify-end" : "justify-start")}>
            <div className={clsx("flex max-w-[80%]", isUser ? "flex-row-reverse" : "flex-row")}>
                {/* Avatar */}
                <div
                    className={clsx(
                        "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-auto",
                        isUser ? "bg-reddit-orange ml-2" : "bg-gray-200 dark:bg-gray-700 mr-2"
                    )}
                >
                    {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-gray-600 dark:text-gray-300" />}
                </div>

                {/* Bubble */}
                <div
                    className={clsx(
                        "p-3 rounded-2xl text-sm shadow-sm",
                        isUser
                            ? "bg-reddit-orange text-white rounded-br-none"
                            : "bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-none border border-gray-100 dark:border-gray-700"
                    )}
                >
                    {message.content}
                </div>
            </div>
        </div>
    );
};
