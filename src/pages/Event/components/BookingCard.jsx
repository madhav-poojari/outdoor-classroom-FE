// BookingCard: the white card beside the page: price, dates, departure, return, what's included,
// seats left and the booking button. With no dated event it offers a WhatsApp enquiry instead.
// Payment: "upi" opens the QR pop-up; otherwise the event's payment_link, or a WhatsApp message.
import { useState } from "react";
import Reveal from "../../../components/common/Reveal.jsx";
import UpiModal from "./UpiModal.jsx";
import { eventUrl } from "../../../api/events/service.js";
import { formatDateRange, formatPrice } from "../../../utils/format.js";

export default function BookingCard({ content, upi, whatsapp, program, event, runs }) {
  const [isQrOpen, setIsQrOpen] = useState(false);
  const messageUrl = (text) => `${whatsapp}?text=${encodeURIComponent(text)}`;

  if (!event) {
    return (
      <Reveal as="aside" className="book">
        <span className="tape"></span>
        <p className="book__price" style={{ fontSize: 28 }}>{content.noDates}</p>
        <p className="book__note">{content.noDatesNote}</p>
        <a className="dark-btn" href={messageUrl(content.enquiryMessage.replace("{name}", program.name))}>{content.enquire}</a>
        <a className="ghost-btn" href={content.seeCalendar.href}>{content.seeCalendar.label}</a>
      </Reveal>
    );
  }

  const dates = formatDateRange(event);
  const bookedPercent = event.seats_total ? Math.round(((event.seats_total - event.seats_left) / event.seats_total) * 100) : 0;
  const bookingMessage = content.bookingMessage.replace("{title}", event.title).replace("{dates}", dates);
  const details = [
    { name: content.dates, value: dates },
    { name: content.where, value: event.venue },
    { name: content.departure, value: event.departure },
    { name: content.return, value: event.return },
    { name: content.includes, value: event.includes },
  ].filter((detail) => detail.value);

  return (
    <>
      <Reveal as="aside" className="book">
        <span className="tape"></span>
        <p className="book__price">{formatPrice(event.price)} <small>{content.perPerson}</small></p>
        <p className="book__note">{event.price_note || content.includesNote.replace("{includes}", event.includes || content.everything)}</p>
        <dl>
          {details.map((detail) => [<dt key={`${detail.name}-name`}>{detail.name}</dt>, <dd key={detail.name}>{detail.value}</dd>])}
        </dl>

        {event.seats_total > 0 && (
          <>
            <small style={{ fontWeight: 600 }}>{content.seats.replace("{left}", event.seats_left).replace("{total}", event.seats_total)}</small>
            <div className="seatbar"><i style={{ width: `${bookedPercent}%` }}></i></div>
          </>
        )}

        {event.payment === "upi" ? (
          <button className="dark-btn magnetic" onClick={() => setIsQrOpen(true)}>{content.payUpi}</button>
        ) : (
          <a
            className="dark-btn magnetic"
            href={event.payment_link || messageUrl(bookingMessage)}
            target={event.payment_link ? "_blank" : undefined}
            rel={event.payment_link ? "noopener" : undefined}
          >
            {content.payRazorpay}
          </a>
        )}
        <a className="ghost-btn" href={whatsapp}>{content.question}</a>

        {runs.length > 1 && (
          <div className="book__dates">
            <small style={{ font: "700 11px var(--f-mono)", letterSpacing: ".1em", textTransform: "uppercase", color: "#888" }}>{content.otherDates}</small>
            {runs.map((run) => (
              <a key={run.id} href={eventUrl(run)} className={run.id === event.id ? "on" : ""}>
                <span>{formatDateRange(run)} · {run.city}</span><b>{formatPrice(run.price)}</b>
              </a>
            ))}
          </div>
        )}
      </Reveal>

      <UpiModal content={upi} whatsapp={whatsapp} amount={formatPrice(event.price)} isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
    </>
  );
}
