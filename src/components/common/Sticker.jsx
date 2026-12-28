// Sticker: a tilted SVG sticker from public/assets/stickers. Clicking one throws confetti (see useClickEffects).
// Example: <Sticker name="climb-it" rotate={-10} style={{ width: 84, right: 14, top: 14 }} />
import { sticker } from "../../constants/photos.js";

export default function Sticker({ name, rotate = 0, style, ...rest }) {
  return (
    <img
      className="stk"
      src={sticker(name)}
      alt=""
      draggable="false"
      style={{ "--r": `${rotate}deg`, ...style }}
      {...rest}
    />
  );
}
