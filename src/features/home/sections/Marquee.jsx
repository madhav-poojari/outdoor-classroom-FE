// Marquee: the endlessly scrolling strip of activities with stickers between them.
// Old index.html line 150.
import { Fragment } from "react";
import { sticker } from "../../../data/photos.js";

const ACTIVITIES = [
  { word: "Rock climbing", sticker: "climb-it" },
  { word: "Stargazing", sticker: "under-the-stars" },
  { word: "Mud play", sticker: "mud-approved" },
  { word: "Campfires", sticker: "campfire-stories" },
  { word: "Heritage walks", sticker: "find-your-own-path" },
  { word: "Bug hunts", sticker: "stay-curious" },
  { word: "No Wi-Fi", sticker: "no-wifi-better-connection" },
];

export default function Marquee() {
  // The list is shown twice in a row so the CSS loop has no visible gap.
  const twice = [...ACTIVITIES, ...ACTIVITIES];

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
