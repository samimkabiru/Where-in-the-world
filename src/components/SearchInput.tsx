import { Box, Input, InputGroup } from '@chakra-ui/react';
import SearchInputIcon from './Icons/SearchInputIcon';

const SearchInput = () => {
  return (
    <Box width={{ base: '100%', lg: '30%' }}>
      <form>
        <InputGroup
          startElement={<SearchInputIcon />}
          justifySelf="self-start"
          bg="bg.subtle"
          borderRadius="md"
          paddingX="10px"
          paddingY="4px"
          marginBottom={{ sm: '15px', lg: '0' }}
          shadow="0 0 15px var(--shadow-color)"
          shadowColor="bg.emphasized"
        >
          <Input
            border="none"
            placeholder="Search for a country..."
            _placeholder={{ fontSize: '13px', color: 'gray.500' }}
            _dark={{ _placeholder: { color: 'white' } }}
            outline="0"
          />
        </InputGroup>
      </form>
    </Box>
  );
};

export default SearchInput;
