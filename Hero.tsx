import { Gift, ArrowRight, Sparkles, Globe2, ShieldCheck, BellRing } from 'lucide-react';
import { SMARTLINK_URL } from '@/config';

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 border border-rose-100/70">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-rose-200/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute right-1/3 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-teal-200/30 blur-2xl" aria-hidden="true" />

        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-600">
              <Sparkles className="h-3.5 w-3.5" />
              Updated Daily
            </span>

            <h1
              id="hero-heading"
              className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl"
            >
              Discover Amazing{' '}
              <span className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                Freebies
              </span>{' '}
              Every Day
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore exciting freebies, rewards and special offers from around the world.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={SMARTLINK_URL}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group inline-flex items-center gap-2 rounded-full bg-rose-500 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-500/25 transition-all hover:-translate-y-0.5 hover:bg-rose-600 hover:shadow-xl hover:shadow-rose-500/30"
              >
                Explore Offers
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <Gift className="h-4 w-4 text-rose-400" />
                New listings added regularly
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative rounded-2xl border border-white bg-white/80 p-8 shadow-xl shadow-rose-100 backdrop-blur">
              <div className="grid gap-4">
                {[
                  { Icon: Globe2, title: 'Offers Worldwide', text: 'Listings from the USA, UK, Europe and beyond.' },
                  { Icon: ShieldCheck, title: 'Curated & Checked', text: 'We list partner campaigns, you decide what to try.' },
                  { Icon: BellRing, title: 'Never Miss Out', text: 'Subscribe to get highlights of fresh listings.' },
                ].map(({ Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4 rounded-xl border border-slate-100 bg-white p-4 transition-shadow hover:shadow-md">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-rose-100 to-amber-100 text-rose-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                      <p className="mt-0.5 text-sm leading-snug text-slate-500">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -right-6 -top-6 rounded-2xl bg-white p-4 shadow-lg" aria-hidden="true">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-orange-400 text-white">
                <Gift className="h-6 w-6" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
