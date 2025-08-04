import { Avatar, Box, HStack, Text, VStack } from '@chakra-ui/react';

interface MessageProps {
  userName: string;
  content: string;
  isOwn?: boolean;
}

export const Message = ({ userName, content, isOwn = false }: MessageProps) => {
  return (
    <HStack
      gap={2}
      justify={isOwn ? 'flex-end' : 'flex-start'}
      w="100%"
      mb={3}
    >
      {!isOwn && (
        <Avatar.Root size="sm">
          <Avatar.Fallback>{userName.charAt(0)}</Avatar.Fallback>
        </Avatar.Root>
      )}
      
      <VStack gap={1} align={isOwn ? 'end' : 'start'} maxW="70%">
        {!isOwn && (
          <Text fontSize="xs" color="gray.500" ml={1}>
            {userName}
          </Text>
        )}
        <Box
          bg={isOwn ? 'green.500' : 'gray.100'}
          color={isOwn ? 'white' : 'black'}
          px={3}
          py={2}
          borderRadius="18px"
          borderTopLeftRadius={isOwn ? '18px' : '4px'}
          borderTopRightRadius={isOwn ? '4px' : '18px'}
          maxW="100%"
          wordBreak="break-word"
        >
          <Text fontSize="sm">{content}</Text>
        </Box>
      </VStack>
      
      {isOwn && (
        <Avatar.Root size="sm">
          <Avatar.Fallback>{userName.charAt(0)}</Avatar.Fallback>
        </Avatar.Root>
      )}
    </HStack>
  );
};
