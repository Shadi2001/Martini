import {images} from '../assets/images';

const description = 'A tailored treatment journey with refined, natural-looking results.';

export const results = [
  {
    id: 1,
    departmentId: 'derma',
    procedure: 'Skin Rejuvenation',
    description,
    before: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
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
