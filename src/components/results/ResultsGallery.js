import BeforeAfterCard from './BeforeAfterCard';

export default function ResultsGallery({ items }) {
  return (
    <div className="baGrid">
      {items.map((item) => <BeforeAfterCard key={item.id} result={item} />)}
    </div>
  );
}
