import { useEffect, useState } from 'react';
import Button from '../common/Button';
import { heroSlides, homeHeroImage } from '../../data/home';

const slideCount = heroSlides.length;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slide = heroSlides[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  function moveSlide(direction) {
    setActiveIndex((current) => (current + direction + slideCount) % slideCount);
  }

  function exploreDepartments() {
    document.getElementById('departments')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(90deg,rgba(241,229,219,.96),rgba(241,229,219,.5) 48%,transparent 72%),url(${homeHeroImage})`,
      }}
    >
      <div className="heroCopy" key={activeIndex}>
        <small>{slide.eyebrow}</small>
        <h1>{slide.title}<br /><em>{slide.emphasis}</em></h1>
        <p>{slide.description}</p>
        <Button onClick={exploreDepartments}>EXPLORE MARTINI</Button>
      </div>
      <div className="pager">
        <button type="button" aria-label="Previous slide" onClick={() => moveSlide(-1)}>←</button>
        0{activeIndex + 1}
        <i><b style={{ width: `${(activeIndex + 1) * Math.floor(100 / slideCount)}%` }} /></i>
        0{slideCount}
        <button type="button" aria-label="Next slide" onClick={() => moveSlide(1)}>→</button>
      </div>
      <span className="vertical">EST. DAMASCUS · SYRIA</span>
    </section>
  );
}
