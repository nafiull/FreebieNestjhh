import { Flame, ArrowRight } from 'lucide-react';
import OfferCard from '@/components/OfferCard';
import { SMARTLINK_URL, type Offer } from '@/config';

interface TrendingSectionProps {
  offers: Offer[];
}

export default function TrendingSection({ offers }: TrendingSectionProps) {
  if (offers.length === 0) return null;

  return (
    <section aria-labelledby="trending-heading" className="rounded-3xl bg-white p-6 sm:p-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-600">
            <Flame className="h-3 w-3" />
            Hot Right Now
          </span>
          <h2 id="trending-heading" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Trending Posts
          </h2>
        </div>
        <a
          href={SMARTLINK_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group hidden items-center gap-1.5 rounded-full border-2 border-slate-900 px-5 py-2 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white sm:inline-flex"
        >
          View All Trending
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} layout="trending" />
        ))}
      </div>
    </section>
  );
}
