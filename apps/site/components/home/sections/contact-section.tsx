"use client";

import { CONTACT_CHANNELS } from "../palines-data";
import { TelegramContactGlyph, WhatsAppContactGlyph } from "../palines-icons";

interface ContactSectionProps {
  readonly onNotify: (message: string) => void;
}

export const ContactSection = ({ onNotify }: ContactSectionProps) => (
  <section className="solo" id="contact" aria-labelledby="contact-heading">
    <h2 id="contact-heading">Contact Palines</h2>
    {CONTACT_CHANNELS.map((channel) => (
      <button
        key={channel.id}
        type="button"
        className="row contact"
        onClick={() => {
          onNotify(channel.toastMessage);
        }}
      >
        <div className={`ico ${channel.id === "whatsapp" ? "wa" : "tg"}`}>
          {channel.id === "whatsapp" ? (
            <WhatsAppContactGlyph />
          ) : (
            <TelegramContactGlyph />
          )}
        </div>
        <div className="txt">
          <div className="t">{channel.name}</div>
          <div className="s">{channel.detail}</div>
        </div>
        <span className="chev" aria-hidden="true">
          &rsaquo;
        </span>
      </button>
    ))}
  </section>
);
