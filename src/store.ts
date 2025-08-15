import { create } from 'zustand';

interface CountryQuery {
  selectedRegion?: string;
  searchText?: string;
}

interface CountryQueryStore {
  countryQuery: CountryQuery;
  setSelectedRegion: (selectedRegion: string) => void;
  setSearchText: (searchText: string) => void;
}

const useCountryQueryStore = create<CountryQueryStore>((set) => ({
  countryQuery: {},
  setSelectedRegion: (selectedRegion) =>
    set((state) => ({
      countryQuery: { ...state.countryQuery, selectedRegion },
    })),
  setSearchText: (searchText) => set(() => ({ countryQuery: { searchText } })),
}));

export default useCountryQueryStore;
