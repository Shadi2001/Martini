import Container from '../common/Container';

export default function ServiceBenefits({ benefits, suitableFor, treatmentAreas }) {
  const columns = [
    { label: 'BENEFITS', items: benefits },
    { label: 'SUITABLE FOR', items: suitableFor },
    { label: 'TREATMENT AREAS', items: treatmentAreas },
  ];

  return (
    <Container className="soft infoColumns">
      {columns.filter(({ items }) => items?.length).map(({ label, items }) => (
        <div key={label}>
          <small>{label}</small>
          {items.map((item) => <p key={item}>→ {item}</p>)}
        </div>
      ))}
    </Container>
  );
}
