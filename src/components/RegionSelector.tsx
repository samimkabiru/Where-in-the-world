import { Button, Icon, Menu, Portal } from '@chakra-ui/react';
import { IoChevronDown } from 'react-icons/io5';

const RegionSelector = () => {
  const regions = ['Africa', 'America', 'Asia', 'Europe', 'Ocenia'];

  return (
    <Menu.Root>
      <Menu.Trigger asChild>
        <Button
          variant="plain"
          size="sm"
          bg="blue.contrast"
          shadow="0 5px 10px var(--shadow-color)"
          shadowColor="gray.muted"
          py="6"
          px="4"
        >
          Filter by Region
          <Icon as={IoChevronDown} ml="6" />
        </Button>
      </Menu.Trigger>
      <Portal>
        <Menu.Positioner>
          <Menu.Content>
            {regions.map((region) => (
              <Menu.Item key={region} value={region}>
                {region}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default RegionSelector;
