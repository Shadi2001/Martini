import {images} from '../assets/images';

export const locations = [
  {
    id: 1,
    name: 'Martini Branch',
    departmentIds: ['derma', 'dental', 'hair'],
    address: 'Central Damascus Â· Address placeholder',
    hours: 'Satâ€“Thu Â· 10:00â€“20:00',
    phone: '+963 00 000 0000',
    image: images.clinic,
    services: 'Derma Â· Dental Â· Hair',
  },
  {
    id: 2,
    name: 'Al Shahbaa Branch',
    departmentIds: ['derma'],
    address: 'Al Shahbaa Â· Address placeholder',
    hours: 'Satâ€“Thu Â· 10:00â€“20:00',
    phone: '+963 00 000 0001',
    image: images.skin,
    services: 'Dermatology Â· Laser Â· Injectables',
  },
];
