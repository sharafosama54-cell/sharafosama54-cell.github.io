import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CircleAlert, Github, Linkedin, Loader2, Mail, MessageCircle, Send, type LucideIcon } from 'lucide-react';
import { useContent } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { SplitText } from '../ui/SplitText';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { DevNote } from '../ui/DevNote';
import { socialLinks, type SocialKey } from '../../lib/social';
import { cn, EASE, isDev } from '../../lib/utils';

const icons: Record<SocialKey, LucideIcon> = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  whatsapp: MessageCircle,
};

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error' | 'unconfigured';
type Fields = { name: string; email: string; subject: string; message: string };
type ErrKey = 'errName' | 'errEmail' | 'errMessage';
type Errors = Partial<Record<keyof Fields, ErrKey>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { t, lang } = useLang();
  const { site, contact } = useContent();
  const links = socialLinks(contact);
  const shown = isDev ? links : links.filter((l) => l.href);

  const [fields, setFields] = useState<Fields>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [honeypot, setHoneypot] = useState('');

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!fields.name.trim()) e.name = 'errName';
    if (!EMAIL_RE.test(fields.email.trim())) e.email = 'errEmail';
    if (fields.message.trim().length < 10) e.message = 'errMessage';
    return e;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (honeypot) return; // bot
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }

    const subject = fields.subject.trim() || `${t.contact.newMessage} ${fields.name.trim()}`;

    if (contact.formEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...fields, subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
        setFields({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
      }
      return;
    }

    if (contact.email) {
      const body = `${fields.message.trim()}\n\n— ${fields.name.trim()} (${fields.email.trim()})`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus('mailto');
      return;
    }

    setStatus('unconfigured');
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="frame pt-28 md:pt-40">
      <div className="border-t hairline pt-6 md:pt-8">
        <Reveal className="flex items-baseline gap-4" y={12}>
          <span className="font-mono text-xs text-accent">06</span>
          <span className="eyebrow">{t.contact.label}</span>
        </Reveal>

        <SplitText
          as="h2"
          id="contact-title"
          key={lang}
          text={t.contact.title}
          className="mt-10 max-w-[16ch] font-display text-[clamp(2.75rem,8vw,8rem)] font-medium leading-[0.92] tracking-[-0.045em]"
        />
      </div>

      <div className="mt-16 grid grid-cols-12 gap-x-6 gap-y-16 md:mt-24">
        {/* Channels */}
        <div className="col-span-12 lg:col-span-5">
          <Reveal>
            <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">
              {t.contact.intro}
            </p>
          </Reveal>

          {shown.length > 0 && (
            <ul className="mt-10 border-t hairline">
              {shown.map((l, i) => {
                const Icon = icons[l.key];
                const content = (
                  <>
                    <span className="flex items-center gap-4">
                      <Icon size={18} strokeWidth={1.25} aria-hidden="true" className="text-muted transition-colors group-hover:text-accent" />
                      <span>
                        <span className="block font-display text-xl tracking-tight md:text-2xl">{t.contact.channels[l.key]}</span>
                        {l.value ? (
                          <span className="block text-sm text-muted">{l.value}</span>
                        ) : (
                          <DevNote>not set · src/content/site.ts</DevNote>
                        )}
                      </span>
                    </span>
                    {l.href && (
                      <ArrowUpRight
                        size={20}
                        strokeWidth={1.25}
                        aria-hidden="true"
                        className="transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                      />
                    )}
                  </>
                );
                return (
                  <Reveal as="li" key={l.key} delay={i * 0.06} className="border-b hairline">
                    {l.href ? (
                      <a
                        href={l.href}
                        target={l.external ? '_blank' : undefined}
                        rel={l.external ? 'noopener noreferrer' : undefined}
                        className="group flex items-center justify-between py-5"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center justify-between py-5 opacity-60">{content}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
          )}
        </div>

        {/* Form */}
        <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7" delay={0.1}>
          <form onSubmit={onSubmit} noValidate aria-describedby="form-status" className="relative">
            <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              <Field id="name" label={t.contact.name} value={fields.name} onChange={update("name")} error={errors.name && t.contact[errors.name]} autoComplete="name" />
              <Field id="email" label={t.contact.email} type="email" value={fields.email} onChange={update("email")} error={errors.email && t.contact[errors.email]} autoComplete="email" />
            </div>
            <Field id="subject" label={t.contact.subject} value={fields.subject} onChange={update('subject')} />
            <Field id="message" label={t.contact.message} multiline value={fields.message} onChange={update("message")} error={errors.message && t.contact[errors.message]} />

            {/* Honeypot: hidden from people, catches simple bots */}
            <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
              <label>
                Leave this empty
                <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
              </label>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
              <Button
                type="submit"
                disabled={status === 'sending'}
                icon={status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} strokeWidth={1.5} />}
              >
                {status === 'sending' ? t.contact.sending : t.contact.send}
              </Button>
              {!contact.formEndpoint && !contact.email && (
                <DevNote>set contact.email or contact.formEndpoint</DevNote>
              )}
            </div>

            <div id="form-status" role="status" aria-live="polite" className="mt-6 min-h-[1.5rem]">
              <AnimatePresence mode="wait">
                {status !== 'idle' && status !== 'sending' && (
                  <motion.p
                    key={status}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={cn(
                      'flex items-start gap-2 text-sm',
                      status === 'sent' || status === 'mailto' ? 'text-fg' : 'text-accent',
                    )}
                  >
                    {status === 'sent' || status === 'mailto' ? (
                      <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    ) : (
                      <CircleAlert size={16} className="mt-0.5 shrink-0" />
                    )}
                    {status in t.contact ? t.contact[status as "sent" | "mailto" | "error" | "unconfigured"] : ""}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>

      <p className="sr-only">{t.contact.label} — {site.name}</p>
    </section>
  );
}


interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
}

function Field({ id, label, value, onChange, error, type = 'text', multiline, autoComplete }: FieldProps) {
  const fieldId = `field-${id}`;
  const errId = `${fieldId}-error`;
  const base =
    'peer w-full resize-none border-0 border-b bg-transparent px-0 pb-3 pt-7 text-base text-fg outline-none transition-colors duration-300 placeholder-transparent focus:border-accent focus:ring-0 focus-visible:outline-none';
  const border = error ? 'border-accent' : 'border-fg/15 hover:border-fg/40';

  return (
    <div className="relative mb-6">
      {multiline ? (
        <textarea
          id={fieldId}
          name={id}
          rows={5}
          placeholder={label}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          className={cn(base, border)}
        />
      ) : (
        <input
          id={fieldId}
          name={id}
          type={type}
          placeholder={label}
          value={value}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          className={cn(base, border)}
        />
      )}
      <label
        htmlFor={fieldId}
        className="pointer-events-none absolute start-0 top-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-all duration-300 peer-placeholder-shown:top-7 peer-placeholder-shown:font-sans peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:font-mono peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.18em] peer-focus:text-accent"
      >
        {label}
      </label>
      {error && (
        <p id={errId} className="mt-2 text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
