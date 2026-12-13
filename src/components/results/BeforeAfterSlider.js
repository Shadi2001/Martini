import { useState } from 'react';

export default function BeforeAfterSlider({ before, after, variant = 'gallery' }) {
  const isHome = variant === 'home';
  const [position, setPosition] = useState(isHome ? 52 : 50);
  const offset = `${position}%`;
  const BeforeImage = isHome ? 'div' : 'span';
  const Handle = isHome ? 'label' : 'i';
  const handle = <Handle aria-hidden="true" style={{ left: offset }}>‹ ›</Handle>;

  return (
    <div className={isHome ? 'compare' : undefined}>
      <img src={after} alt="After" />
      <BeforeImage style={{ width: offset }}><img src={before} alt="Before" /></BeforeImage>
      {isHome && handle}
      <input
        type="range"
        aria-label="Compare before and after"
        min={isHome ? 10 : 8}
        max={isHome ? 90 : 92}
        value={position}
        onChange={(event) => setPosition(event.target.value)}
      />
      {!isHome && handle}
      <b>BEFORE</b><b>AFTER</b>
    </div>
  );
}
