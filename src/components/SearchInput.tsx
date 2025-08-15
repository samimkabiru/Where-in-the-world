import { Box, Input, InputGroup } from '@chakra-ui/react';
import SearchInputIcon from './Icons/SearchInputIcon';
import useCountryQueryStore from '@/store';
import { useRef } from 'react';
import trimWhiteSpace from '@/services/trimWhiteSpace';

const SearchInput = () => {
  const setSearchText = useCountryQueryStore((s) => s.setSearchText);
  const searchRef = useRef<HTMLInputElement>(null);

  return (
    <Box width={{ base: '100%', lg: '30%' }}>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (searchRef.current) {
            setSearchText(trimWhiteSpace(searchRef.current.value));

            searchRef.current.value = '';
          }
        }}
      >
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
            ref={searchRef}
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
