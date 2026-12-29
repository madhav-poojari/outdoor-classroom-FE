// Hero: the big photo at the top of the Event page, with the program name, a sticker and three tags.
// The third tag (dates and city) only shows when there is a dated event.
import Sticker from "../../../components/common/Sticker.jsx";
import Tag from "../../../components/common/Tag.jsx";
import { PHOTO, img } from "../../../constants/photos.js";
import { formatDateRange } from "../../../utils/format.js";

export default function Hero({ program, event, category, duration, agePrefix }) {
  return (
    <section className="ev-hero">
      <img id="evImg" src={event ? event.image : img(PHOTO[program.image] || PHOTO.hills)} alt="" />
      {program.sticker && <Sticker name={program.sticker} rotate={10} />}
      <div className="ev-hero__in">
        <span className="ev-hero__real">{[category.label, program.real].filter(Boolean).join(" · ")}</span>
        <h1>{program.name}</h1>
        <div className="tags" style={{ marginTop: 16 }}>
          <Tag colour={category.color}>{duration.label}</Tag>
          <Tag colour="yellow">{agePrefix} {program.age}</Tag>
          {event && <Tag colour="pink">{formatDateRange(event)} · {event.city}</Tag>}
        </div>
      </div>
    </section>
  );
}
