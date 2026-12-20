// PathwayCard: one learning pathway. Closed it shows a photo and title; open it grows to full width
// and lists the skills it builds and its programs. Pathways.jsx decides which card is open.
// Example: <PathwayCard pathway={pathway} number={1} isOpen={false} onToggle={() => …} delay=".08s" />
import { PHOTO, img } from "../../../constants/photos.js";
import Reveal from "../../../components/common/Reveal.jsx";
import Tag from "../../../components/common/Tag.jsx";
import { REDUCED_MOTION } from "../../../utils/motion.js";

export default function PathwayCard({ pathway, number, isOpen, onToggle, delay }) {
  function handleClick(event) {
    const card = event.currentTarget.closest(".pw");
    onToggle();
    // After opening, scroll the card into view (the old page waited 60 ms for the layout to change).
    if (!isOpen) {
      setTimeout(() => card.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" }), 60);
    }
  }

  return (
    <Reveal as="article" className={isOpen ? "pw open" : "pw"} delay={delay}>
      <button className="pw__btn" aria-expanded={isOpen} onClick={handleClick}>
        <div className="pw__img">
          <img src={img(PHOTO[pathway.photo])} alt="" />
          <span className="pw__num">PATHWAY {String(number).padStart(2, "0")}</span>
          <span className="pw__emoji">{pathway.emoji}</span>
        </div>
        <div className="pw__head">
          <h3>{pathway.title}</h3>
          <p>{pathway.tagline}</p>
          <span className="pw__open">Explore programs <span>↓</span></span>
        </div>
      </button>

      <div className="pw__detail">
        <p className="pw__intro">{pathway.intro}</p>
        <div className="pw__builds">
          {pathway.builds.map((skill) => <Tag key={skill} colour={pathway.colour}>{skill}</Tag>)}
        </div>
        <div className="pw__progs">
          {pathway.programs.map((program, index) => (
            <ProgramCard key={program.name} program={program} index={index} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}

// One program inside an open pathway. "index" staggers the cards' entrance (CSS uses --k).
function ProgramCard({ program, index }) {
  return (
    <div className="pw__prog" style={{ "--k": index }}>
      <h4>{program.name}</h4>
      <p>{program.text}</p>
      <small>Learning focus<span>{program.focus.join(" • ")}</span></small>
    </div>
  );
}
