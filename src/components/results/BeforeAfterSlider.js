import { useState } from 'react';

export default function BeforeAfterSlider({ before, after, subject, variant = 'gallery' }) {
  const isHome = variant === 'home';
  const [position, setPosition] = useState(isHome ? 52 : 50);

  return (
    <div
      className={isHome ? 'compare comparisonSlider' : 'comparisonSlider'}
      style={{ '--reveal-position': `${position}%` }}
    >
      <img className="comparisonImage" src={after} alt={subject ? `After treatment: ${subject}` : 'After'} />
      <img className="comparisonImage comparisonBefore" src={before} alt={subject ? `Before treatment: ${subject}` : 'Before'} />
      <span className="comparisonDivider" aria-hidden="true" />
      <span className="comparisonHandle" aria-hidden="true">‹ ›</span>
      <input
        type="range"
        aria-label="Compare before and after"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(event.target.value)}
      />
      <b>BEFORE</b><b>AFTER</b>
    </div>
  );
}
