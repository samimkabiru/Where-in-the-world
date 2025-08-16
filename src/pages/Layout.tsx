import NavBar from '@/components/NavBar';
import { Box } from '@chakra-ui/react';
import { Outlet } from 'react-router';

const Layout = () => {
  return (
    <>
      <Box
        position="fixed"
        zIndex={1}
        bg="white"
        w="auto"
        left="0"
        top="0"
        right="0"
      >
        <NavBar />
      </Box>
      <Box p="5" pt="0" bg="bg.subtle" h="100dvh" mt={20}>
        <Outlet />
      </Box>
    </>
  );
};

export default Layout;
