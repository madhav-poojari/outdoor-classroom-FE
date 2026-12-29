// AboutProgram: the description, four "At a glance" tiles, the activities and the core elements.
// All of it describes the program; only "Group size" uses the dated event (its total seats).
import Reveal from "../../../components/common/Reveal.jsx";
import Label from "../../../components/common/Label.jsx";
import Tag from "../../../components/common/Tag.jsx";

const COLOURS = ["green", "yellow", "pink", "blue", "purple", "orange"];

export default function AboutProgram({ content, program, event, category, duration }) {
  const { labels, facts, coreIcons } = content;
  const tiles = [
    { name: facts.who, value: program.category === "flagship" ? program.age : `${facts.agePrefix} ${program.age}`, colour: "green" },
    { name: facts.duration, value: duration.label, colour: "yellow" },
    { name: facts.groupSize, value: event?.seats_total ? facts.upTo.replace("{count}", event.seats_total) : facts.usualGroupSize, colour: "blue" },
    { name: facts.category, value: category.label, colour: "purple" },
  ];

  return (
    <>
      {program.essence && (
        <section className="ev-section">
          <Label>{labels.essence}</Label>
          <Reveal as="p" className="essence">{program.essence}</Reveal>
        </section>
      )}

      <section className="ev-section">
        <Label>{labels.glance}</Label>
        <div className="facts">
          {tiles.map((tile) => (
            <Reveal key={tile.name} className={`tile tile--${tile.colour}`}>
              <small>{tile.name}</small>
              <b>{tile.value}</b>
            </Reveal>
          ))}
        </div>
      </section>

      {program.activities.length > 0 && (
        <section className="ev-section">
          <Label>{labels.activities}</Label>
          <Reveal className="tags">
            {program.activities.map((activity, index) => (
              <Tag key={activity} colour={COLOURS[index % COLOURS.length]}>{activity}</Tag>
            ))}
          </Reveal>
        </section>
      )}

      {program.core.length > 0 && (
        <section className="ev-section">
          <Label>{labels.core}</Label>
          <Reveal className="core">
            {program.core.map((element, index) => (
              <div key={element}>
                <i style={{ background: `var(--${COLOURS[index % COLOURS.length]})` }}>{coreIcons[index % coreIcons.length]}</i>
                {element}
              </div>
            ))}
          </Reveal>
        </section>
      )}
    </>
  );
}
