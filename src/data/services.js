import {images} from '../assets/images';
import {slugify} from '../utils/slugify';

const serviceNamesByDepartment = {
  derma: {
    dermatology: [
      'Skin Consultation',
      'Skin Treatments',
      'Acne Treatments',
      'Pigmentation Treatments',
      'Skin Rejuvenation',
    ],
    injectables: [
      'Botox',
      'Fillers',
      'Lip Filler',
      'Facial Contouring',
      'Injectable Aesthetic Treatments',
    ],
    laser: ['Laser Hair Removal', 'Candela Laser', 'Skin Laser Treatments'],
    'skin-care': ['Hydrafacial', 'Deep Skin Cleansing', 'Facial Treatments', 'Skin Rejuvenation Therapy'],
    'face-body': [
      'Face Tightening',
      'Non-Surgical Aesthetic Treatments',
      'Body Treatments',
      'Body Skin Care',
      'Body Contouring',
    ],
  },
  dental: {
    cosmetic: ['Hollywood Smile', 'Veneers', 'Teeth Whitening', 'Smile Design'],
    restorative: ['Fillings', 'Crowns', 'Bridges', 'Restorations'],
    general: ['Dental Examination', 'Cleaning', 'Polishing', 'Preventive Dental Care'],
    endodontics: ['Root Canal Treatments', 'Endodontic Treatments'],
    implants: ['Dental Implants', 'Implant Consultation'],
    additional: ['Gum Care', 'Night Guards', 'Emergency Dental Care'],
  },
  hair: {
    'hair-restoration': [
      'Hair Transplantation',
      'Hair Restoration',
      'Hair Loss Consultation',
      'Pre/Post Transplant Care',
    ],
  },
};

const detailsByDepartment = {
  derma: {
    image: images.skin,
    coverImage: images.derma,
    treatmentAreas: ['Face', 'Neck', 'Body'],
  },
  dental: {
    image: images.smile,
    coverImage: images.dental,
    treatmentAreas: ['Smile', 'Teeth', 'Gums'],
  },
  hair: {
    image: images.hair,
    coverImage: images.hair,
    treatmentAreas: ['Hairline', 'Crown', 'Scalp'],
  },
};

function createService(departmentId, categoryId, name, featured) {
  const slug = slugify(name);
  const treatment = name.toLowerCase();
  const {image, coverImage, treatmentAreas} = detailsByDepartment[departmentId];

  return {
    id: `${departmentId}-${slug}`,
    name,
    slug,
    departmentId,
    categoryId,
    shortDescription: `Personalized ${treatment} with a focus on comfort, precision and natural-looking results.`,
    fullDescription: `Every ${treatment} journey begins with a thoughtful consultation. Your specialist considers your goals, clinical needs and lifestyle before creating a clear, personalized plan.`,
    image,
    coverImage,
    benefits: [
      'Personalized treatment plan',
      'Expert clinical care',
      'Natural, considered results',
      'Thoughtful aftercare',
    ],
    suitableFor: [
      'People seeking an expert assessment',
      'Those who value subtle, lasting results',
      'Clients looking for a tailored approach',
    ],
    treatmentAreas: [...treatmentAreas],
    featured,
  };
}

export const services = Object.entries(serviceNamesByDepartment).flatMap(([departmentId, categories]) =>
  Object.entries(categories).flatMap(([categoryId, names]) =>
    names.map((name, index) => createService(departmentId, categoryId, name, index < 2))
  )
);
