export default function ResultSource({ source }) {
  return (
    <p className="resultSource">
      Photos cropped from <a href={source.url}>{source.credit}</a> under{' '}
      <a href={source.licenseUrl}>{source.license}</a>.
    </p>
  );
}
