export default function PageHero({ title, by, description, image, children }) {
  return (
    <section className="pageHero">
      <img src={image} alt="" />
      <div>
        <h1>{title}</h1>
        {by && <i>{by}</i>}
        <p>{description}</p>
        {children}
      </div>
    </section>
  );
}
