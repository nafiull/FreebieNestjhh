import { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Sidebar from '@/components/Sidebar';
import OffersSection from '@/components/OffersSection';
import TrendingSection from '@/components/TrendingSection';
import BottomPromo from '@/components/BottomPromo';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';
import { OFFERS } from '@/data/offers';

const SECTION_IDS: Record<string, string> = {
  Home: 'top',
  Freebies: 'offers',
  Rewards: 'rewards',
  Giveaways: 'offers',
  Trending: 'trending',
  Contact: 'contact',
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');

  const filteredOffers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return OFFERS.filter((offer) => {
      const matchesCategory = selectedCategory === null || offer.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        offer.title.toLowerCase().includes(query) ||
        offer.description.toLowerCase().includes(query) ||
        offer.category.toLowerCase().includes(query) ||
        offer.countries.some((country) => country.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const trendingOffers = useMemo(() => OFFERS.filter((offer) => offer.trending).slice(0, 6), []);

  const handleNavigate = (target: string) => {
    setActiveSection(target);
    const sectionId = SECTION_IDS[target] ?? 'top';
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSearch = () => {
    setSearchOpen(true);
    handleNavigate('Freebies');
    requestAnimationFrame(() => {
      document.getElementById('offer-search')?.focus();
    });
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <a
        href="#offers"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-rose-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to offers
      </a>

      <Header onNavigate={handleNavigate} onSearch={handleSearch} activeSection={activeSection} />

      <main>
        <Hero />

        <div id="offers" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <Sidebar
              selectedCategory={selectedCategory}
              onSelectCategory={(category) => {
                setSelectedCategory(category);
                setPage(1);
              }}
              searchQuery={searchOpen || searchQuery ? searchQuery : ''}
              onSearchChange={(query) => {
                setSearchQuery(query);
                setSearchOpen(true);
                setPage(1);
              }}
            />
            <OffersSection offers={filteredOffers} page={page} onPageChange={setPage} />
          </div>
        </div>

        <div id="trending" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-6 sm:px-6 lg:px-8">
          <TrendingSection offers={trendingOffers} />
        </div>

        <div id="rewards" className="scroll-mt-24">
          <BottomPromo />
        </div>

        <div id="contact" className="scroll-mt-24">
          <NewsletterSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
