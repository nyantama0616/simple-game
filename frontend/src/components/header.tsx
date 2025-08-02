import { Box, Container, Heading } from '@chakra-ui/react';

export const Header = () => {
  return (
    <Box
      as="header"
      bg="white"
      shadow="sm"
      borderBottom="1px"
      borderColor="gray.200"
    >
      <Container maxW="container.xl" py={4}>
        <Heading as="h1" size="lg" color="gray.800">
          Simple Game
        </Heading>
      </Container>
    </Box>
  );
};
