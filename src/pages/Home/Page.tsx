import { Box, ButtonGroup, Heading, IconButton, Text } from "@chakra-ui/react";
import { FaThumbsDown, FaThumbsUp } from "react-icons/fa";

const Post = ({ title }: { title: string }) => (
  <Box display="flex" alignItems="center">
    <Text>{title}</Text>
    <ButtonGroup padding="2">
      <IconButton
        as={FaThumbsUp}
        variant="ghost"
        size="2xs"
        colorPalette="blue"
      />
      <IconButton
        as={FaThumbsDown}
        variant="ghost"
        size="2xs"
        colorPalette="purple"
      />
    </ButtonGroup>
  </Box>
);

const Person = ({ name }: { name: string }) => {
  return (
    <Box as="article">
      <Box as="header">
        <Heading>{name}</Heading>
      </Box>
      <Box>
        <Text>Posts:</Text>
        <Box>
          <Post title="Hello, world" />
        </Box>
      </Box>
    </Box>
  );
};

const Home = () => (
  <Box width="full" height="full">
    <Person name="Tim Roberts" />
  </Box>
);

export default Home;
