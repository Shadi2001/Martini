import BeforeAfterSlider from './BeforeAfterSlider';

export default function BeforeAfterCard({ result }) {
  return (
    <article className="ba">
      <BeforeAfterSlider before={result.before} after={result.after} />
      <h3>{result.procedure}</h3>
      <p>{result.description}</p>
    </article>
  );
}
