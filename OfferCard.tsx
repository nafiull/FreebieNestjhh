import { ArrowRight, Globe2, Flame } from 'lucide-react';
import { SMARTLINK_URL, type Offer } from '@/config';

const CATEGORY_STYLES: Record<string, string> = {
  'Free Samples': 'bg-rose-100 text-rose-700',
  Giveaways: 'bg-violet-100 text-violet-700',
  Rewards: 'bg-amber-100 text-amber-700',
  'Gift Cards': 'bg-sky-100 text-sky-700',
  'Special Deals': 'bg-emerald-100 text-emerald-700',
  'Free Trials': 'bg-orange-100 text-orange-700',
  'Digital Freebies': 'bg-teal-100 text-teal-700',
  'Trending Offers': 'bg-pink-100 text-pink-700',
};

interface OfferCardProps {
  offer: Offer;
  layout?: 'grid' | 'featured' | 'trending';
}

export default function OfferCard({ offer, layout = 'grid' }: OfferCardProps) {
  const badge = CATEGORY_STYLES[offer.category] ?? 'bg-slate-100 text-slate-700';
  const compact = layout === 'trending';

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-100/70 ${
        compact ? 'sm:flex-row' : ''
      } ${layout === 'featured' ? 'md:col-span-3' : ''}`}
    >
      <div
        className={`relative overflow-hidden ${
          compact
            ? 'h-40 w-full sm:h-auto sm:w-2/5'
            : layout === 'featured'
              ? 'h-64 w-full'
              : 'h-44 w-full'
        }`}
      >
        <img
          src={offer.image}
          alt={offer.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {offer.trending && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-rose-600 shadow-sm">
            <Flame className="h-3 w-3" />
            Trending
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col p-5 ${compact ? 'sm:w-3/5' : ''}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${badge}`}>
            {offer.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            <Globe2 className="h-3 w-3" />
            {offer.countries.join(', ')}
          </span>
        </div>

        <h3
          className={`mt-3 font-bold leading-snug text-slate-900 ${
            compact ? 'text-base' : 'text-lg'
          }`}
        >
          {offer.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">
          {offer.description}
        </p>

        <div className="mt-auto pt-4">
          <a
            href={SMARTLINK_URL}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-rose-500 px-5 py-2 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-500 hover:text-white"
          >
            View Details
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
