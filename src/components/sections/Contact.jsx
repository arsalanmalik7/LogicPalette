import React, { useState } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import Reveal, { SectionHeading } from '../Reveal';

const initialForm = { name: '', email: '', subject: '', message: '' };

// Email-sender backend. Body shape: { to, subject, text, html, from, cc, bcc, replyTo }
const SEND_ENDPOINT = 'https://email-sender-wuxz.onrender.com/send';
const INBOX = 'arsalantech277@gmail.com';

const escapeHtml = (str = '') =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

const buildHtml = ({ name, email, subject, message }) => `
  <div style="font-family:Inter,Arial,sans-serif;background:#0b0f14;padding:32px;color:#e2e8f0;">
    <div style="max-width:560px;margin:0 auto;background:#0e141b;border:1px solid rgba(255,255,255,0.08);border-radius:16px;overflow:hidden;">
      <div style="padding:24px 28px;background:linear-gradient(120deg,#3b82f6,#22d3ee);">
        <h1 style="margin:0;font-size:18px;color:#0b0f14;font-weight:800;">New message from LogicPalette</h1>
      </div>
      <div style="padding:28px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="padding:8px 0;color:#94a3b8;width:90px;">Name</td>
            <td style="padding:8px 0;color:#ffffff;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#94a3b8;">Email</td>
            <td style="padding:8px 0;color:#ffffff;">
              <a href="mailto:${escapeHtml(email)}" style="color:#22d3ee;text-decoration:none;">${escapeHtml(email)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#94a3b8;">Subject</td>
            <td style="padding:8px 0;color:#ffffff;">${escapeHtml(subject) || '—'}</td>
          </tr>
        </table>
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.08);">
          <p style="margin:0 0 8px;color:#94a3b8;font-size:12px;text-transform:uppercase;letter-spacing:0.15em;">Message</p>
          <p style="margin:0;color:#e2e8f0;font-size:14px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</p>
        </div>
      </div>
    </div>
  </div>
`;

const buildText = ({ name, email, subject, message }) =>
  `New message from LogicPalette\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || '—'}\n\nMessage:\n${message}`;

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setError('');

    try {
      const res = await fetch(SEND_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: INBOX,
          subject: form.subject
            ? `[LogicPalette] ${form.subject}`
            : `[LogicPalette] New message from ${form.name}`,
          text: buildText(form),
          html: buildHtml(form),
          replyTo: form.email,
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setError(err.message || 'Something went wrong. Please try again.');
    }
  };

  const isSending = status === 'sending';

  return (
    <section id="contact-form" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-blueprint-fine opacity-50 mask-radial-fade" />
      <div className="relative mx-auto max-w-3xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Get in touch"
            title="Send us a message"
            description="Fill out the form below and we'll get back to you. Tell us a little about what you're building."
          />
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={handleSubmit}
            className="glass mt-12 rounded-3xl border border-white/10 p-6 md:p-9"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                label="Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                disabled={isSending}
                required
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@company.com"
                disabled={isSending}
                required
              />
            </div>

            <div className="mt-5">
              <Field
                label="Subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project inquiry"
                disabled={isSending}
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-slate-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                disabled={isSending}
                required
                placeholder="Tell us about the problem you're solving..."
                className="w-full resize-y rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-soft/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-cyan-soft/20 disabled:opacity-60"
              />
            </div>

            <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <button
                type="submit"
                disabled={isSending}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric to-cyan-soft px-7 py-3.5 text-sm font-bold text-ink shadow-lg shadow-electric/25 transition hover:shadow-cyan-soft/30 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>

              <span className="inline-flex items-center gap-2 font-mono text-sm text-slate-500">
                <Mail className="h-4 w-4" />
                arsalantech277@gmail.com
              </span>
            </div>

            {status === 'success' && (
              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-sm text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                Thanks! Your message has been sent. We&apos;ll be in touch soon.
              </div>
            )}

            {status === 'error' && (
              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-rose-400/20 bg-rose-400/[0.06] px-4 py-3 text-sm text-rose-300">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {error}
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
};

const Field = ({ label, name, type = 'text', value, onChange, placeholder, disabled, required }) => (
  <div>
    <label
      htmlFor={name}
      className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-slate-400"
    >
      {label}
      {required && <span className="text-cyan-soft"> *</span>}
    </label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-soft/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-cyan-soft/20 disabled:opacity-60"
    />
  </div>
);

export default Contact;
