import { createFileRoute } from '@tanstack/react-router';
import { Box, Text } from '@chakra-ui/react';
import { Message } from '@/components/chat/message';
import { MessageList } from '@/components/chat/message-list';

export const Route = createFileRoute('/')({
  component: () => <App />,
});

const App = () => {
  return (
    <Box p={4} maxW="md" mx="auto">
      <Text fontSize="xl" fontWeight="bold" mb={4} textAlign="center">
        Chat App
      </Text>

      <MessageList>
        <Message userName="Alice" content="Hello, world!" />
        <Message
          userName="You"
          content="Hi Alice! How are you?"
          isOwn={true}
        />
        <Message userName="Bob" content="Good morning everyone!" />
        <Message
          userName="You"
          content="Morning! Beautiful day today"
          isOwn={true}
        />
        <Message
          userName="Alice"
          content="Yes, the weather is really nice today!"
        />
      </MessageList>
    </Box>
  );
};

export default App;
