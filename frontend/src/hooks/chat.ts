import { useState, useCallback } from 'react';

export interface Message {
  id: string;
  userName: string;
  content: string;
  timestamp: Date;
}

export const useChat = (userName: string = 'User') => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      userName: 'Alice',
      content: 'Hello everyone!',
      timestamp: new Date(Date.now() - 60000),
    },
    {
      id: '2',
      userName: 'Bob',
      content: 'Hey Alice! How are you?',
      timestamp: new Date(Date.now() - 30000),
    },
    {
      id: '3',
      userName: 'Charlie',
      content: 'Good morning!',
      timestamp: new Date(Date.now() - 10000),
    },
  ]);

  const sendMessage = useCallback(
    (content: string) => {
      if (!content.trim()) return;

      const newMessage: Message = {
        id: Date.now().toString(),
        userName,
        content: content.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, newMessage]);
    },
    [userName],
  );

  return {
    messages,
    sendMessage,
  };
};
