import { FormEvent, useState } from 'react';
import { Check, CheckCircle2, Copy, Mail, Send } from 'lucide-react';

const EMAIL = 'saurabhmishrs05@gmail.com';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Full-Stack Web App');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || !message.trim()) {
      setError('Please fill in your name, valid email, and project details.');
      return;
    }
    setError('');
    setSending(true);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType,
          message: message.trim(),
          _subject: `New Portfolio Inquiry: ${projectType} from ${name.trim()}`,
          _captcha: 'false',
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to send message. Please email directly.');
      }

      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Could not send message. Please email ${EMAIL} directly.`
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="border-t border-slate-200 py-20 dark:border-slate-800">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-indigo-950 p-8 text-white shadow-xl md:grid-cols-2 sm:p-12 dark:border-slate-800">
          <div className="flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                ● Available for Freelance Work
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight">
                Let&apos;s build your next product
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Need a SaaS dashboard, e-commerce store, REST API, or landing page? Send your requirements and I&apos;ll reply within 24 hours.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Direct Email
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-medium hover:bg-white/15"
                >
                  <Mail className="h-4 w-4 text-indigo-300" />
                  <span>{EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2.5 text-xs font-semibold hover:bg-white/10"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-3.5 rounded-2xl bg-white p-6 text-slate-900 shadow-lg dark:bg-slate-950 dark:text-white"
          >
            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                <h3 className="mt-3 text-base font-bold">Inquiry Sent!</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Thanks for reaching out. You can also email me directly at {EMAIL}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                />
                <input
                  type="email"
                  placeholder="Your Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                />
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                >
                  <option value="Full-Stack Web App">Full-Stack Web App</option>
                  <option value="SaaS Dashboard / Admin Panel">SaaS Dashboard / Admin Panel</option>
                  <option value="E-Commerce Platform">E-Commerce Platform</option>
                  <option value="Landing Page / Frontend">Landing Page / Frontend</option>
                </select>
                <textarea
                  rows={3}
                  placeholder="Tell me about your project & timeline *"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-900"
                />
                {error && <p className="text-xs font-medium text-red-600">{error}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? 'Sending...' : 'Send Project Inquiry'}</span>
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
