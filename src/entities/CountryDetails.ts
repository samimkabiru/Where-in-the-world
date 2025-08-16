export interface CountryDetails {
  name: {
    common: string;
    official: string;
    nativeName: {
      [name: string]: {
        common: string;
      };
    };
  };
  currencies: {
    [name: string]: {
      name: string;
    };
  };
  languages: {
    [name: string]: string;
  };
  flags: {
    svg: string;
  };
  population: number;
  region: string;
  capital: string[];
  tld: string[];
  borders: string[];
}
