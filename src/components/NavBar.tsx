import { Flex, Heading } from '@chakra-ui/react';
import ColorModeSwitch from './ColorModeSwitch';

const NavBar = () => {
  return (
    <Flex justifyContent="space-between" alignItems="center" py="4" px="2">
      <Heading>Where In the World?</Heading>
      <ColorModeSwitch />
    </Flex>
  );
};

export default NavBar;
