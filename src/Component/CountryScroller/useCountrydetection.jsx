import axios from 'axios';

const DetectCountry = async () => {
  try {
    const { data } = await axios.get('https://ipwho.is/');
    return data.country_code;
  } catch (error) {
    console.error('Country detection failed:', error);
    return null;
  }
};

export default DetectCountry;
