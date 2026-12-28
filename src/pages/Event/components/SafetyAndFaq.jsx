// SafetyAndFaq: the three safety tiles and the questions that open on click. Same on every event.
import Reveal from "../../../components/common/Reveal.jsx";
import Label from "../../../components/common/Label.jsx";

export default function SafetyAndFaq({ content }) {
  return (
    <>
      <section className="ev-section">
        <Label>{content.labels.safety}</Label>
        <div className="safety">
          {content.safety.map((tile, index) => (
            <Reveal key={tile.title} className={`tile tile--${tile.colour}`} delay={index ? `${index * 0.08}s` : undefined}>
              <h4>{tile.title}</h4>
              <p>{tile.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ev-section faq">
        <Label>{content.labels.questions}</Label>
        {content.faq.map((item) => (
          <details key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
