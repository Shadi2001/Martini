import ServiceCard from './ServiceCard';

export default function ServiceGrid({ items }) {
  return (
    <div className="pageCards serviceCards">
      {items.map((service) => <ServiceCard key={service.id} service={service} />)}
    </div>
  );
}
