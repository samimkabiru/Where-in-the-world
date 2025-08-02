import axios from 'axios';

export default axios.create({
  baseURL: 'https://restcountries.com/v3.1',
  params: {
    fields:
      'name,flag,region,capital,population,nativeName,currencies,tld,languages,borders',
  },
});
