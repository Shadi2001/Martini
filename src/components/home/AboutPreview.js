import Button from '../common/Button';

export default function AboutPreview() {
  return (
    <section className="intro" id="the-house">
      <small>WELCOME TO MARTINI</small>
      <p>
        We believe beauty is not a formula.<br />
        It is the quiet alignment of <em>health, artistry</em><br />
        and the confidence to feel entirely yourself.
      </p>
      <Button className="link">OUR PHILOSOPHY</Button>
    </section>
  );
}
