import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import { servicePreviews } from '../../data/home';
import { pathForService } from '../../utils/paths';

const filters = ['all', 'derma', 'dental', 'hair'];

export default function FeaturedServices() {
  const [filter, setFilter] = useState('all');
  const navigate = useNavigate();
  const visibleServices = servicePreviews.filter(({ service }) => (
    filter === 'all' || service.departmentId === filter
  ));

  return (
    <section className="treatments" id="treatments">
      <SectionHeading
        eyebrow="SIGNATURE TREATMENTS"
        description="Personalized, evidence-led care. Always natural. Always unmistakably you."
      >
        Expertise meets<br /><em>intention.</em>
      </SectionHeading>
      <div className="filters">
        {filters.map((option) => (
          <button
            type="button"
            key={option}
            className={filter === option ? 'on' : ''}
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
          >
            {option.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="serviceGrid">
        {visibleServices.map(({ service, title, image, description }) => (
          <article key={service.id}>
            <div>
              <img src={image} alt={title} />
              <small>{service.departmentId.toUpperCase()}</small>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <Button className="link" onClick={() => navigate(pathForService(service))}>DISCOVER</Button>
          </article>
        ))}
      </div>
    </section>
  );
}
