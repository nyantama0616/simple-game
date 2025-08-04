import { Box, VStack } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface MessageListProps {
  children: ReactNode;
}

export const MessageList = ({ children }: MessageListProps) => {
  return (
    <Box flex="1" overflowY="auto" maxH="500px" px={2} py={2}>
      <VStack gap={0} align="stretch">
        {children}
      </VStack>
    </Box>
  );
};
