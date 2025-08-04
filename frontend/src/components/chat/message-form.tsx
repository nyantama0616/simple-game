import { useState } from 'react';
import { Box, Button, HStack, Input } from '@chakra-ui/react';

interface MessageFormProps {
  onSendMessage: (content: string) => void;
}

export const MessageForm = ({ onSendMessage }: MessageFormProps) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <Box p={3} borderTop="1px" borderColor="gray.200">
      <form onSubmit={handleSubmit}>
        <HStack gap={2}>
          <Input
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            flex="1"
          />
          <Button type="submit" colorScheme="blue" disabled={!message.trim()}>
            Send
          </Button>
        </HStack>
      </form>
    </Box>
  );
};
