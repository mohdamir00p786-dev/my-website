import { Wheat, Coffee, CookingPot, Leaf, Bean } from 'lucide-react';

const NAVBAR_DATA = [
  {
    id: 1,
    label: 'HOME',
    href: '/',
    iscolor: true,
    iscurrentlogo: true,
    type: 'link',
    section: 'left',
  },

  {
    id: 2,
    label: 'WHO WE ARE',
    href: '/about',
    iscurrentlogo: true,
    type: 'dropdown',
    section: 'left',
    items: [
      {
        id: 1,
        label: 'INTRODUCTION',
        href: '/about/introduction',
      },
      {
        id: 2,
        label: 'OUR LEGACY',
        href: '/about/legacy',
      },
    ],
  },

  {
    id: 3,
    label: 'OUR PRODUCTS',
    iscurrentlogo: true,
    href: '/products',
    type: 'mega-menu',
    section: 'left',

    items: [
      {
        id: 1,
        label: 'WHEAT',
        href: '/products/wheat',
        icon: Wheat,
      },
      {
        id: 2,
        label: 'CORN',
        href: '/products/corn',
        icon: Wheat,
      },
      {
        id: 3,
        label: 'BARLEY',
        href: '/products/barley',
        icon: Wheat,
      },
      {
        id: 4,
        label: 'SUGAR',
        href: '/products/sugar',
        icon: CookingPot,
      },
      {
        id: 5,
        label: 'TEA',
        href: '/products/tea',
        icon: Leaf,
      },
      {
        id: 6,
        label: 'COFFEE',
        href: '/products/coffee',
        icon: Coffee,
      },
      {
        id: 7,
        label: 'BASMATI RICE',
        href: '/products/basmati-rice',
        icon: Wheat,
      },
      {
        id: 8,
        label: 'LONG GRAIN RICE',
        href: '/products/long-grain-rice',
        icon: Wheat,
      },
      {
        id: 9,
        label: 'MEDIUM GRAIN RICE',
        href: '/products/medium-grain-rice',
        icon: Wheat,
      },
      {
        id: 10,
        label: 'FAVA BEANS',
        href: '/products/fava-beans',
        icon: Bean,
      },
      {
        id: 11,
        label: 'LENTILS',
        href: '/products/lentils',
        icon: Bean,
      },
      {
        id: 12,
        label: 'WHITE BEANS',
        href: '/products/white-beans',
        icon: Bean,
      },
      {
        id: 13,
        label: 'CHICKPEAS',
        href: '/products/chickpeas',
        icon: Bean,
      },
      {
        id: 14,
        label: 'PEAS',
        href: '/products/peas',
        icon: Bean,
      },
      {
        id: 15,
        label: 'DRIED FRUITS',
        href: '/products/dried-fruits',
        icon: Leaf,
      },
      {
        id: 16,
        label: 'HERBS',
        href: '/products/herbs',
        icon: Leaf,
      },
      {
        id: 17,
        label: 'SPICES',
        href: '/products/spices',
        icon: Leaf,
      },
    ],
  },

  {
    id: 4,
    label: 'CONTACT US',
    href: '/contact',
    type: 'link',
    iscurrentlogo2: false,
    section: 'right',
  },
];

export default NAVBAR_DATA;
