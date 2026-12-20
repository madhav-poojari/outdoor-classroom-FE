// Marquee: the endlessly scrolling strip of activities with stickers between them.
// Old index.html line 150. The activities come from home.json → marquee.
import { Fragment } from "react";
import { sticker } from "../../../constants/photos.js";

export default function Marquee({ activities }) {
  // The list is shown twice in a row so the CSS loop has no visible gap.
  const twice = [...activities, ...activities];

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__in">
        {twice.map((activity, index) => (
          <Fragment key={index}>
            <span>{activity.word}</span>
            <img src={sticker(activity.sticker)} alt="" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
