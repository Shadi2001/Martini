import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import useWhatsApp from '../../hooks/useWhatsApp';

export default function ConsultationSection() {
  const { open } = useWhatsApp();

  return (
    <section className="visit" id="journal">
      <SectionHeading eyebrow="COME AS YOU ARE">
        Your journey starts<br /><em>with a conversation.</em>
      </SectionHeading>
      <p>Tell us what you’re considering. Our care team will guide you, with honesty and without pressure.</p>
      <Button onClick={() => open({ message: 'Hello, I would like to book a consultation at MARTINI.' })}>
        BOOK YOUR CONSULTATION
      </Button>
    </section>
  );
}
