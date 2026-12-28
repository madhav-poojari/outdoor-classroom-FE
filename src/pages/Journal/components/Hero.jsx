// Hero: the heading at the top of the Photo journal page.
import Reveal from "../../../components/common/Reveal.jsx";
import SplitHeading from "../../../components/common/SplitHeading.jsx";
import Label from "../../../components/common/Label.jsx";

export default function Hero({ content }) {
  return (
    <section className="page-hero">
      <div className="wrap center">
        <Label>{content.label}</Label>
        <SplitHeading as="h1" parts={content.heading} />
        <Reveal as="p" className="lead">{content.lead}</Reveal>
      </div>
    </section>
  );
}
