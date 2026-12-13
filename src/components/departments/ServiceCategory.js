import ServiceGrid from '../services/ServiceGrid';

export default function ServiceCategory({ name, items, heading: Heading = 'h3' }) {
  return (
    <div className="category">
      <Heading>{name}</Heading>
      <ServiceGrid items={items} />
    </div>
  );
}
