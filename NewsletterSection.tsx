import { useState } from 'react';
import { Mail, CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    const { error } = await supabase.from('newsletter_subscribers').insert({ email });

    if (error) {
      if (error.code === '23505') {
        setStatus('success');
        setMessage("You're already subscribed — you're all set!");
      } else {
        setStatus('error');
        setMessage('Something went wrong. Please try again in a moment.');
      }
      return;
    }

    setStatus('success');
    setMessage('Thanks for subscribing! Watch your inbox for new freebies.');
    setEmail('');
  };

  return (
    <section aria-labelledby="newsletter-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-500 via-orange-500 to-amber-500 p-8 sm:p-14">
        <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-amber-300/25 blur-2xl" aria-hidden="true" />

        <div className="relative mx-auto max-w-2xl text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white/20 text-white backdrop-blur">
            <Mail className="h-7 w-7" />
          </span>
          <h2 id="newsletter-heading" className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
            Never Miss a Freebie!
          </h2>
          <p className="mt-3 text-white/85">
            Join our mailing list and get the freshest freebies, rewards and special deals
            delivered straight to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="h-12 flex-1 rounded-full border-0 bg-white px-5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-white/40"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-slate-900 px-7 text-sm font-bold text-white transition-all hover:bg-slate-800 disabled:opacity-60"
            >
              {status === 'loading' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Subscribe
            </button>
          </form>

          {status === 'success' && message && (
            <p role="status" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <CheckCircle2 className="h-4 w-4" />
              {message}
            </p>
          )}
          {status === 'error' && message && (
            <p role="alert" className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-900/40 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
              <AlertCircle className="h-4 w-4" />
              {message}
            </p>
          )}

          <p className="mt-5 text-xs text-white/70">
            No spam, ever. Unsubscribe at any time with one click.
          </p>
        </div>
      </div>
    </section>
  );
}
