import useWhatsApp from '../../hooks/useWhatsApp';

export default function FloatingWhatsApp({ isHome }) {
  const { open } = useWhatsApp();
  const message = isHome ? 'Hello, I would like to book a consultation at MARTINI.' : undefined;

  return (
    <button type="button" className="wa" onClick={() => open({ message })} aria-label="WhatsApp">
      WA
    </button>
  );
}
