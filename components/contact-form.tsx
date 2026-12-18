"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

type ContactFormProps = {
  recipient: string;
  locale: "fr" | "en";
  labels: { name: string; email: string; message: string; submit: string };
};

export function ContactForm({ recipient, locale, labels }: ContactFormProps) {
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const sender = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = locale === "fr" ? `Message depuis le portfolio — ${name}` : `Portfolio message — ${name}`;
    const body = locale === "fr" ? `${message}\n\nNom : ${name}\nEmail : ${sender}` : `${message}\n\nName: ${name}\nEmail: ${sender}`;
    setNotice(locale === "fr" ? "Ton application de messagerie va s’ouvrir avec le message prérempli. Il restera à l’envoyer." : "Your email application should open with the message filled in. You will still need to send it.");
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form-minimal" onSubmit={handleSubmit}>
      <label htmlFor="contact-name">{labels.name}</label>
      <input id="contact-name" name="name" required maxLength={100} autoComplete="name" />
      <label htmlFor="contact-email">{labels.email}</label>
      <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" />
      <label htmlFor="contact-message">{labels.message}</label>
      <textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={6} />
      <button type="submit">{labels.submit}<ArrowUpRight size={14} /></button>
      <p>{notice || (locale === "fr" ? "Le formulaire prépare un email dans ton application de messagerie ; aucun message n’est envoyé automatiquement par le site." : "This form prepares an email in your mail application; the website does not send it automatically.")}</p>
    </form>
  );
}
