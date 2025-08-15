import { Box } from '@chakra-ui/react';
import { type ReactNode } from 'react';

const CountryCardContainer = ({ children }: { children: ReactNode }) => {
  return (
    <Box
      cursor="pointer"
      borderRadius="15px"
      overflow="hidden"
      shadow="0 6px 20px var(--shadow-color)"
      shadowColor="gray.muted"
      _hover={{ transform: 'scale(1.05)', transition: 'transform .3s' }}
    >
      {children}
    </Box>
  );
};

export default CountryCardContainer;
