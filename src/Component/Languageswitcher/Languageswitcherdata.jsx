import English from '@/assets/icons/language switcher iicon.svg';
import SaudiArabiaFlag from '@/assets/images/Arabic.svg';
import FranceFlag from '@/assets/images/Freanch.png';

const LANGUAGE_DATA = [
  {
    id: 1,
    code: 'EN',
    language: { English },
    flag: English,
  },
  {
    id: 2,
    code: 'AR',
    language: { SaudiArabiaFlag },
    flag: SaudiArabiaFlag,
  },
  {
    id: 3,
    code: 'FR',
    language: { FranceFlag },
    flag: FranceFlag,
  },
];

export default LANGUAGE_DATA;
