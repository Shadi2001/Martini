import Button from '../common/Button';
import { images } from '../../assets/images';
import useWhatsApp from '../../hooks/useWhatsApp';

export default function VerdiBanner() {
  const { open } = useWhatsApp();

  return (
    <section className="verdi">
      <img src={images.verdi} alt="Verdi meal" />
      <div>
        <small>A TASTE OF WELLBEING</small>
        <h2>VERDI</h2>
        <i>by Nabil Martini</i>
        <p>Nourishment, reimagined. Beautifully balanced meals created to make feeling good taste exceptional.</p>
        <Button onClick={() => open({ message: 'Hello, I would like to book a Verdi meal order at MARTINI.' })}>
          DISCOVER VERDI
        </Button>
      </div>
    </section>
  );
}
