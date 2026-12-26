import { ArrowRight, Sparkles } from 'lucide-react';
import OfferCard from '@/components/OfferCard';
import { SMARTLINK_URL, type Offer } from '@/config';

const PER_PAGE = 5;

interface OffersSectionProps {
  offers: Offer[];
  page: number;
  onPageChange: (page: number) => void;
}

export default function OffersSection({ offers, page, onPageChange }: OffersSectionProps) {
  const totalPages = Math.max(1, Math.ceil(offers.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageOffers = offers.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <section aria-labelledby="offers-heading">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rose-600">
            <Sparkles className="h-3 w-3" />
            Handpicked
          </span>
          <h2 id="offers-heading" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Latest Freebies & Offers
          </h2>
        </div>
        <a
          href={SMARTLINK_URL}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="group hidden items-center gap-1.5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-rose-600 sm:inline-flex"
        >
          Explore More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>

      {pageOffers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
          <p className="text-lg font-bold text-slate-900">No offers found</p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different search term or category.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {pageOffers.map((offer) => (
            <OfferCard key={offer.id} offer={offer} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Offers pagination" className="mt-8 flex items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => onPageChange(pageNumber)}
              aria-current={pageNumber === safePage ? 'page' : undefined}
              className={`h-10 w-10 rounded-full text-sm font-bold transition-colors ${
                pageNumber === safePage
                  ? 'bg-rose-500 text-white shadow-md shadow-rose-200'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-rose-50 hover:text-rose-600'
              }`}
            >
              {pageNumber}
            </button>
          ))}
        </nav>
      )}
    </section>
  );
}
