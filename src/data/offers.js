import {images} from '../assets/images';

const description = 'A considered introduction to MARTINI care, available for a limited time.';

export const offers = [
  {
    id: 1,
    departmentId: 'derma',
    title: 'The Skin Renewal Edit',
    description,
    discount: '20%',
    image: images.derma,
  },
  {
    id: 2,
    departmentId: 'dental',
    title: 'The Smile Consultation',
    description,
    discount: 'Consultation',
    image: images.dental,
  },
  {
    id: 3,
    departmentId: 'hair',
    title: 'Hair Confidence Plan',
    description,
    discount: 'Package',
    image: images.hair,
  },
];
