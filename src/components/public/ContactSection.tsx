import React, { useState } from 'react';
import { Check, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Language, SiteContent } from '../../types/site';

interface ContactSectionProps {
  content: SiteContent;
  lang: Language;
  sectionIndex?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  content,
  lang,
  sectionIndex = '08',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const t = content.translations[lang];
  const c = content.contacts;

  const hasVisibleContact =
    (c.showPhone && c.phone) ||
    (c.showEmail && c.email) ||
    (c.showLocation && c.location) ||
    (c.showLinkedin && c.linkedin) ||
    (c.showInstagram && c.instagram) ||
    (c.showWebsite && c.website) ||
    (c.otherLinks || []).some((l) => l.visible && l.url);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (name.trim().length < 2 || !email.includes('@') || message.trim().length < 5) {
      setErrorMsg(
        lang === 'en'
          ? 'Please complete your name, a valid email address, and your message.'
          : 'Por favor preencha o seu nome, um email válido e a sua mensagem.'
      );
      return;
    }

    const recipient = (c.email || 'oliveirajoana129@gmail.com').trim();
    const mailSubject =
      subject.trim() ||
      (lang === 'en'
        ? `Portfolio Inquiry — ${name.trim()}`
        : `Contacto Portfólio — ${name.trim()}`);
    const mailBody = [
      `${lang === 'en' ? 'Name' : 'Nome'}: ${name.trim()}`,
      `Email: ${email.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section
      id="contactos"
      className="border-t border-[var(--cv-border)] bg-[var(--cv-surface)] py-16 md:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--cv-accent)] font-semibold mb-2 tabular-nums">
            {sectionIndex}
          </p>
          <h2 className="font-editorial-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.14em] text-[var(--cv-heading)] mb-4 [text-wrap:balance]">
            {t.sectionContactsTitle ||
              (lang === 'en' ? 'Contact Information' : 'Informações de Contacto')}
          </h2>
          <p className="text-sm md:text-base text-[var(--cv-text)] leading-[1.7] mb-8 max-w-[46ch]">
            {t.sectionContactsSubtitle}
          </p>

          {hasVisibleContact && (
            <div className="space-y-4 border-t border-[var(--cv-border)] pt-6 text-sm">
              {c.showPhone && c.phone && (
                <div className="flex items-center gap-3 text-[var(--cv-heading)]">
                  <Phone className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${c.phone.replace(/\s+/g, '')}`}
                    className="hover:underline underline-offset-4 tabular-nums"
                  >
                    {c.phone}
                  </a>
                </div>
              )}

              {c.showEmail && c.email && (
                <div className="flex items-center gap-3 text-[var(--cv-heading)]">
                  <Mail className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${c.email}`}
                    className="hover:underline underline-offset-4 break-all"
                  >
                    {c.email}
                  </a>
                </div>
              )}

              {c.showLocation && c.location && (
                <div className="flex items-center gap-3 text-[var(--cv-heading)]">
                  <MapPin className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                  <span>{c.location}</span>
                </div>
              )}

              {c.showLinkedin && c.linkedin && (
                <div className="flex items-center gap-3 text-[var(--cv-heading)]">
                  <ExternalLink
                    className="w-4 h-4 text-[var(--cv-accent)] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={c.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </div>
              )}

              {c.showInstagram && c.instagram && (
                <div className="flex items-center gap-3 text-[var(--cv-heading)]">
                  <ExternalLink
                    className="w-4 h-4 text-[var(--cv-accent)] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={c.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Instagram
                  </a>
                </div>
              )}

              {c.showWebsite && c.website && (
                <div className="flex items-center gap-3 text-[var(--cv-heading)]">
                  <ExternalLink
                    className="w-4 h-4 text-[var(--cv-accent)] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={c.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4"
                  >
                    Website
                  </a>
                </div>
              )}

              {(c.otherLinks || [])
                .filter((l) => l.visible && l.url)
                .map((link) => (
                  <div key={link.id} className="flex items-center gap-3 text-[var(--cv-heading)]">
                    <ExternalLink
                      className="w-4 h-4 text-[var(--cv-accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      {link.label}
                    </a>
                  </div>
                ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-[#F7F1E7] border border-[var(--cv-border)] p-7 md:p-9 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs uppercase tracking-[0.14em] text-[var(--cv-heading)] font-medium mb-2"
                >
                  {t.contactFormName || (lang === 'en' ? 'Full name' : 'Nome completo')}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  maxLength={120}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[var(--cv-border)] px-3.5 py-2.5 text-sm text-[var(--cv-heading)] bg-[#FAF6EE] focus:outline-none focus:border-[var(--cv-heading)]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs uppercase tracking-[0.14em] text-[var(--cv-heading)] font-medium mb-2"
                >
                  {t.contactFormEmail || (lang === 'en' ? 'Email address' : 'Email')}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={180}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[var(--cv-border)] px-3.5 py-2.5 text-sm text-[var(--cv-heading)] bg-[#FAF6EE] focus:outline-none focus:border-[var(--cv-heading)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs uppercase tracking-[0.14em] text-[var(--cv-heading)] font-medium mb-2"
              >
                {t.contactFormSubject || (lang === 'en' ? 'Subject' : 'Assunto')}
              </label>
              <input
                id="contact-subject"
                type="text"
                maxLength={180}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-[var(--cv-border)] px-3.5 py-2.5 text-sm text-[var(--cv-heading)] bg-[#FAF6EE] focus:outline-none focus:border-[var(--cv-heading)]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs uppercase tracking-[0.14em] text-[var(--cv-heading)] font-medium mb-2"
              >
                {t.contactFormMessage || (lang === 'en' ? 'Message' : 'Mensagem')}
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                maxLength={3000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full border border-[var(--cv-border)] px-3.5 py-2.5 text-sm text-[var(--cv-heading)] bg-[#FAF6EE] focus:outline-none focus:border-[var(--cv-heading)] resize-y"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                {errorMsg}
              </p>
            )}

            {sent && (
              <p
                role="status"
                className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2.5 flex items-center gap-2"
              >
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.contactFormSuccess}</span>
              </p>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.16em] bg-[var(--cv-heading)] text-white hover:bg-[#444444] transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {t.contactFormSubmit || (lang === 'en' ? 'Send message' : 'Enviar mensagem')}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
