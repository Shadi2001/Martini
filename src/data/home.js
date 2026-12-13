import { images } from '../assets/images';
import { departments } from './departments';
import { results } from './results';
import { services } from './services';

export const heroSlides = [
  {
    eyebrow: 'THE MARTINI EXPERIENCE',
    title: 'The Art of',
    emphasis: 'Being You.',
    description: 'Integrated care for skin, smiles, hair and wellbeing—designed around your confidence.',
  },
  {
    eyebrow: 'MARTINI DERMA CLINIC',
    title: 'Science, with',
    emphasis: 'a softer touch.',
    description: 'Expert dermatology and subtle aesthetics guided by your natural features.',
  },
  {
    eyebrow: 'BY NABIL MARTINI',
    title: 'Confidence is',
    emphasis: 'beautiful.',
    description: 'One destination. Four distinct worlds of exceptional care.',
  },
];

export const departmentPreviews = [
  {
    departmentId: 'derma',
    description: 'Skin health, refined with precision.',
  },
  {
    departmentId: 'dental',
    description: 'Confident smiles, thoughtfully designed.',
  },
  {
    departmentId: 'hair',
    description: 'Natural restoration. Lasting confidence.',
  },
  {
    departmentId: 'verdi',
    description: 'Wellness, served beautifully.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85',
  },
].map(({ departmentId, description, image }) => {
  const department = departments.find(({ id }) => id === departmentId);
  return {
    department,
    description,
    image: image ?? department.coverImage.replace('w=1600', 'w=1200'),
  };
});

export const servicePreviews = [
  {
    serviceId: 'derma-skin-rejuvenation',
    description: 'Restore luminosity with treatments tailored to your skin.',
  },
  {
    serviceId: 'dental-smile-design',
    description: 'A harmonious smile designed entirely around you.',
  },
  {
    serviceId: 'hair-hair-restoration',
    description: 'Advanced techniques for naturally fuller results.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85',
  },
  {
    serviceId: 'derma-injectable-aesthetic-treatments',
    title: 'Injectables',
    description: 'Subtle enhancement in expert hands, never overdone.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85',
  },
].map(({ serviceId, title, description, image }) => {
  const service = services.find(({ id }) => id === serviceId);
  return {
    service,
    title: title ?? service.name,
    description,
    image: image ?? service.image.replace('w=1200', 'w=900'),
  };
});

const featuredResult = results.find(({ departmentId }) => departmentId === 'derma');

export const resultPreview = {
  procedure: featuredResult.procedure,
  before: featuredResult.before.replace('w=900&q=80', 'w=1000&q=85'),
  after: featuredResult.after.replace('w=900&q=80', 'w=1000&q=85'),
};

export const homeHeroImage = images.hero;
