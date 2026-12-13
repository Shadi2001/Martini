import HeroSlider from '../components/home/HeroSlider';
import AboutPreview from '../components/home/AboutPreview';
import DepartmentsSection from '../components/home/DepartmentsSection';
import FeaturedServices from '../components/home/FeaturedServices';
import WhyMartini from '../components/home/WhyMartini';
import BeforeAfterPreview from '../components/home/BeforeAfterPreview';
import VerdiBanner from '../components/home/VerdiBanner';
import ConsultationSection from '../components/home/ConsultationSection';

export default function HomePage() {
  return (
    <main id="home">
      <HeroSlider />
      <AboutPreview />
      <DepartmentsSection />
      <FeaturedServices />
      <WhyMartini />
      <BeforeAfterPreview />
      <VerdiBanner />
      <ConsultationSection />
    </main>
  );
}
