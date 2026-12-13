import Button from '../common/Button';
import SectionHeading from '../common/SectionHeading';
import BeforeAfterSlider from '../results/BeforeAfterSlider';
import ResultSource from '../results/ResultSource';
import { resultPreview } from '../../data/home';

export default function BeforeAfterPreview() {
  return (
    <section className="results" id="results">
      <div className="resultText">
        <SectionHeading eyebrow="PUBLISHED CASE STUDY">
          A difference<br />you can <em>feel.</em>
        </SectionHeading>
        <p>{resultPreview.description}</p>
        <hr />
        <small>{resultPreview.procedure.toUpperCase()} &nbsp;&nbsp; · &nbsp;&nbsp; {resultPreview.sessions} SESSIONS</small>
        <hr />
        <Button to="/results" className="link pale">VIEW ALL RESULTS</Button>
        <ResultSource source={resultPreview.source} />
      </div>
      <BeforeAfterSlider
        before={resultPreview.before}
        after={resultPreview.after}
        subject="patient’s cheek"
        variant="home"
      />
    </section>
  );
}
