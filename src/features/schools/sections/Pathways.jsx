// Pathways: "Learning Experiences Designed For The Real World." The six pathway cards
// (only one open at a time) and the "we run these as…" format tags.
// Old schools.html lines 54–167.
import { useState } from "react";
import SplitHeading from "../../../shared/components/SplitHeading.jsx";
import Tag from "../../../shared/components/Tag.jsx";
import PathwayCard from "../PathwayCard.jsx";

// Cards fade in left to right in each row of three: 0s, .08s, .16s.
const ROW_DELAYS = [undefined, ".08s", ".16s"];

export default function Pathways({ content }) {
  const [openIndex, setOpenIndex] = useState(null); // null = all closed

  return (
    <section className="section" id="pathways" style={{ paddingTop: 20 }}>
      <div className="wrap center">
        <span className="boxed">{content.kicker}</span>
        <SplitHeading parts={content.heading} />
        <p className="handlead">{content.intro}</p>

        <div className="pathways" style={{ textAlign: "left" }}>
          {content.items.map((pathway, index) => (
            <PathwayCard
              key={pathway.title}
              pathway={pathway}
              number={index + 1}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              delay={ROW_DELAYS[index % 3]}
            />
          ))}
        </div>

        <p className="hand" style={{ fontSize: 24, margin: "40px 0 0" }}>{content.formatsLabel}</p>
        <div className="formats">
          {content.formats.map((format) => <Tag key={format.text} colour={format.colour}>{format.text}</Tag>)}
        </div>
      </div>
    </section>
  );
}
