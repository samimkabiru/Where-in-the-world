import { Icon } from '@chakra-ui/react';
import { IoIosSearch } from 'react-icons/io';

const SearchInputIcon = () => {
  return (
    <Icon size="md" color="gray" _dark={{ color: 'white' }}>
      <IoIosSearch />
    </Icon>
  );
};

export default SearchInputIcon;
