import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import BeforeAfterSlider from '../results/BeforeAfterSlider';
import { resultPreview } from '../../data/home';

export default function BeforeAfterPreview() {
  return (
    <section className="results" id="results">
      <div className="resultText">
        <SectionHeading eyebrow="REAL RESULTS">
          A difference<br />you can <em>feel.</em>
        </SectionHeading>
        <p>Every result is a collaboration—guided by expertise, shaped by your goals, and created to last.</p>
        <hr />
        <small>{resultPreview.procedure.toUpperCase()} &nbsp;&nbsp; · &nbsp;&nbsp; 03 SESSIONS</small>
        <hr />
        <Button className="link pale">VIEW ALL RESULTS</Button>
      </div>
      <BeforeAfterSlider
        before={resultPreview.before}
        after={resultPreview.after}
        variant="home"
      />
    </section>
  );
}
