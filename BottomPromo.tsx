import { Gift, Percent, Sparkles, ArrowRight } from 'lucide-react';
import { SMARTLINK_URL } from '@/config';

const PROMOS = [
  {
    Icon: Gift,
    title: 'Freebie Discovery',
    text: 'Browse fresh free samples, trials and digital goodies curated from verified partner campaigns around the world.',
    cta: 'Explore Freebies',
    gradient: 'from-rose-500 to-pink-500',
    glow: 'shadow-rose-500/30',
  },
  {
    Icon: Percent,
    title: 'Rewards Discovery',
    text: 'See how loyalty programs, cashback apps and survey panels reward their members — on your own terms.',
    cta: 'Explore Rewards',
    gradient: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/30',
  },
];

export default function BottomPromo() {
  return (
    <section aria-label="Featured promotions" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid gap-5 md:grid-cols-2">
        {PROMOS.map(({ Icon, title, text, cta, gradient, glow }) => (
          <div
            key={title}
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} p-8 shadow-lg ${glow}`}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/15 blur-2xl" aria-hidden="true" />
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 text-white backdrop-blur">
              <Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 flex items-center gap-2 text-xl font-extrabold text-white">
              {title}
              <Sparkles className="h-4 w-4 opacity-70" />
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">{text}</p>
            <a
              href={SMARTLINK_URL}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-slate-900 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              {cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 text-center text-xs leading-relaxed text-slate-500">
        FreebieNest links to third-party offers for information only. Eligibility, availability
        and terms are set by each partner and may change without notice. Nothing on this site is
        a promise of a reward or payment.
      </div>
    </section>
  );
}
