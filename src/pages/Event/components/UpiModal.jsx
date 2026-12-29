// UpiModal: the "Scan to pay" pop-up. Closes with ✕ or a click on the dark background.
// It is drawn straight into <body>, so the booking card's layout can't trap it.
import { createPortal } from "react-dom";

export default function UpiModal({ content, whatsapp, amount, isOpen, onClose }) {
  return createPortal(
    <div className="qr-modal" hidden={!isOpen} onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="qr-card" role="dialog" aria-modal="true" aria-labelledby="qrT">
        <button className="qr-close" aria-label={content.close} onClick={onClose}>✕</button>
        <h3 id="qrT" style={{ font: "800 24px var(--f-display)", margin: 0 }}>{content.title} <span>{amount}</span></h3>
        <div className="qr">{content.placeholder}</div>
        <p style={{ fontSize: 14, color: "#666", margin: 0 }}>
          {content.after} <a className="arrow-link" href={whatsapp}>{content.linkLabel} <span>→</span></a> {content.confirm}
        </p>
      </div>
    </div>,
    document.body
  );
}
