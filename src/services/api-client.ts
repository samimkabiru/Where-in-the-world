import axios from 'axios';

export default axios.create({
  baseURL: 'https://restcountries.com/v3.1',
  params: {
    fields:
      'name,flags,region,capital,population,nativeName,currencies,tld,languages,borders',
  },
});
