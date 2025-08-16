import { Flex, Heading } from '@chakra-ui/react';
import ColorModeSwitch from './ColorModeSwitch';
import { Link } from 'react-router';

const NavBar = () => {
  return (
    <Flex justifyContent="space-between" alignItems="center" py="4" px="2">
      <Heading>
        <Link to="/">Where In the World?</Link>
      </Heading>
      <ColorModeSwitch />
    </Flex>
  );
};

export default NavBar;
