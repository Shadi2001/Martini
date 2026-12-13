import BeforeAfterSlider from './BeforeAfterSlider';
import ResultSource from './ResultSource';

export default function BeforeAfterCard({ result }) {
  return (
    <article className="ba">
      <BeforeAfterSlider before={result.before} after={result.after} subject={result.source ? 'patient’s cheek' : undefined} />
      <h3>{result.procedure}</h3>
      <p>{result.description}</p>
      {result.source && <ResultSource source={result.source} />}
    </article>
  );
}
