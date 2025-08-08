import { create } from 'zustand';

interface CountryQueryStore {
  searchText: string;
  setSearchText: (searchText: string) => void;
}

const useCountryQueryStore = create<CountryQueryStore>((set) => ({
  searchText: '',
  setSearchText: (searchText) => set(() => ({ searchText })),
}));

export default useCountryQueryStore;
