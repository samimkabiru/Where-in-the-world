import { create } from 'zustand';

interface CountryQueryStore {
  selectedRegion: string;
  setSelectedRegion: (selectedRegion: string) => void;
}

const useCountryQueryStore = create<CountryQueryStore>((set) => ({
  selectedRegion: '',
  setSelectedRegion: (selectedRegion) => set(() => ({ selectedRegion })),
}));

export default useCountryQueryStore;
