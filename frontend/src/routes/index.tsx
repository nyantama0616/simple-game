import { createFileRoute } from '@tanstack/react-router';
import { Box, Text, VStack } from '@chakra-ui/react';
import { Message } from '@/components/chat/message';
import { MessageList } from '@/components/chat/message-list';
import { MessageForm } from '@/components/chat/message-form';
import { useChat } from '@/hooks/chat';

export const Route = createFileRoute('/')({
  component: () => <App />,
});

const App = () => {
  const { messages, sendMessage } = useChat('You');

  return (
    <Box p={4} maxW="md" mx="auto" h="100vh">
      <Text fontSize="xl" fontWeight="bold" mb={4} textAlign="center">
        Chat App
      </Text>

      <VStack gap={0} h="calc(100vh - 120px)">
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
        
        <MessageForm onSendMessage={sendMessage} />
      </VStack>
    </Box>
  );
};

export default App;
