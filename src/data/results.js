import {images} from '../assets/images';

const description = 'A tailored treatment journey with refined, natural-looking results.';

export const results = [
  {
    id: 1,
    departmentId: 'derma',
    procedure: 'Skin Rejuvenation',
    description: 'Cheek close-ups of the same patient at baseline and three months after four laser sessions.',
    before: '/assets/skin-rejuvenation-before.jpg',
    after: '/assets/skin-rejuvenation-after.jpg',
    treatmentSlug: 'skin-rejuvenation',
    sessions: 4,
    source: {
      credit: 'Belletti et al., Medicina (2023), Figure 1A–B',
      url: 'https://www.mdpi.com/1648-9144/59/10/1857',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
  },
  {
    id: 2,
    departmentId: 'dental',
    procedure: 'Smile Design',
    description,
    before: images.dental,
    after: images.dental,
  },
  {
    id: 3,
    departmentId: 'hair',
    procedure: 'Hair Transplantation',
    description,
    before: images.hair,
    after: images.hair,
  },
];
