import { Button } from '@chakra-ui/react';
import { FaMoon, FaRegMoon } from 'react-icons/fa';
import { useColorMode } from './ui/color-mode';

const ColorModeSwitch = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Button variant="ghost" onClick={() => toggleColorMode()}>
      {colorMode === 'light' ? <FaMoon /> : <FaRegMoon />} Dark Mode
    </Button>
  );
};

export default ColorModeSwitch;
