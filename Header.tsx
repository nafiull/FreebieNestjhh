import { useEffect, useState } from 'react';
import { Search, Menu, X, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { SITE_NAME } from '@/config';

const NAV_LINKS = ['Home', 'Freebies', 'Rewards', 'Giveaways', 'Trending', 'Contact'];

interface HeaderProps {
  onNavigate: (target: string) => void;
  onSearch: () => void;
  activeSection: string;
}

export default function Header({ onNavigate, onSearch, activeSection }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (target: string) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => handleNav('Home')}
          className="flex items-center gap-2 text-left"
          aria-label={`${SITE_NAME} home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-400 text-white shadow-sm">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
            </svg>
          </span>
          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            Freebie<span className="text-rose-500">Nest</span>
          </span>
        </button>

        <nav aria-label="Main navigation" className="ml-6 hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link;
            return (
              <button
                key={link}
                onClick={() => handleNav(link)}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-rose-50 text-rose-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link}
              </button>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <button
            onClick={onSearch}
            aria-label="Search offers"
            className="grid h-10 w-10 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <Search className="h-5 w-5" />
          </button>
          <span className="mx-1 h-6 w-px bg-slate-200" aria-hidden="true" />
          {[
            { Icon: Facebook, label: 'Facebook' },
            { Icon: Twitter, label: 'Twitter' },
            { Icon: Instagram, label: 'Instagram' },
            { Icon: Youtube, label: 'YouTube' },
          ].map(({ Icon, label }) => (
            <a
              key={label}
              href="#"
              onClick={(e) => e.preventDefault()}
              aria-label={`${SITE_NAME} on ${label}`}
              className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-500 transition-all hover:bg-rose-500 hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1 lg:hidden">
          <button
            onClick={onSearch}
            aria-label="Search offers"
            className="grid h-10 w-10 place-items-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <Search className="h-5 w-5" />
          </button>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="grid h-10 w-10 place-items-center rounded-full text-slate-600 hover:bg-slate-100"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-lg lg:hidden">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => handleNav(link)}
              className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${
                activeSection === link
                  ? 'bg-rose-50 text-rose-600'
                  : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link}
            </button>
          ))}
          <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Social media link"
                className="grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
