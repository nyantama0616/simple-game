import { Box, Container, Text } from '@chakra-ui/react';

export const Footer = () => {
  return (
    <Box
      as="footer"
      bg="gray.50"
      borderTop="1px"
      borderColor="gray.200"
      mt="auto"
    >
      <Container maxW="container.xl" py={4}>
        <Text fontSize="sm" color="gray.600" textAlign="center">
          © 2024 Simple Game. All rights reserved.
        </Text>
      </Container>
    </Box>
  );
};
