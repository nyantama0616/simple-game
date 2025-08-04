import { createFileRoute } from '@tanstack/react-router';
import { Box, Text } from '@chakra-ui/react';
import { Message } from '@/components/chat/message';
import { MessageList } from '@/components/chat/message-list';
import { useChat } from '@/hooks/chat';

export const Route = createFileRoute('/')({
  component: () => <App />,
});

const App = () => {
  const { messages } = useChat('You');

  return (
    <Box p={4} maxW="md" mx="auto">
      <Text fontSize="xl" fontWeight="bold" mb={4} textAlign="center">
        Chat App
      </Text>

      <MessageList>
        {messages.map((message) => (
          <Message
            key={message.id}
            userName={message.userName}
            content={message.content}
            isOwn={message.userName === 'You'}
          />
        ))}
      </MessageList>
    </Box>
  );
};

export default App;
