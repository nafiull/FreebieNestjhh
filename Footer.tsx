import { useState } from 'react';
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Youtube, Bird } from 'lucide-react';
import { SITE_NAME } from '@/config';

const FOOTER_LINKS = [
  { label: 'About Us', href: '#' },
  { label: 'Contact', href: '#' },
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms & Conditions', href: '#' },
  { label: 'Disclaimer', href: '#' },
];

const SOCIALS = [
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  const [openPolicy, setOpenPolicy] = useState<string | null>(null);

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-rose-500 via-orange-400 to-amber-400 text-white">
                <Bird className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Freebie<span className="text-rose-400">Nest</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Discover Amazing Freebies, Rewards & Special Deals. We curate free samples,
              giveaways and offers from around the world so you never miss out.
            </p>
            <div className="mt-5 flex gap-2">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={`${SITE_NAME} on ${label}`}
                  className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-rose-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => setOpenPolicy(openPolicy === link.label ? null : link.label)}
                    aria-expanded={openPolicy === link.label}
                    className="text-sm text-slate-400 transition-colors hover:text-rose-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            {openPolicy && (
              <div className="mt-4 rounded-xl bg-slate-800 p-4 text-xs leading-relaxed text-slate-400">
                <p className="font-bold text-white">{openPolicy}</p>
                <p className="mt-2">
                  {openPolicy === 'About Us' &&
                    'FreebieNest is an independent discovery site. We list publicly available promotions from third-party partners and never guarantee availability, rewards or outcomes.'}
                  {openPolicy === 'Contact' &&
                    'The quickest way to reach the team is through our social channels. We read every message and usually reply within a few business days.'}
                  {openPolicy === 'Privacy Policy' &&
                    'We collect only the information you give us (such as your email when subscribing) and use it solely to send the updates you asked for. We never sell personal data.'}
                  {openPolicy === 'Terms & Conditions' &&
                    'By using this site you agree to use it for personal, non-commercial purposes. Offers are provided by third parties under their own terms.'}
                  {openPolicy === 'Disclaimer' &&
                    'FreebieNest links to third-party offers for information only. Eligibility, availability and terms are set by each partner and may change without notice. This site may contain affiliate links.'}
                </p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-rose-400" />
                hello@freebienest.example
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-rose-400" />
                Contact form coming soon
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-rose-400" />
                Serving visitors worldwide
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved. Offers listed on this
            site are provided by third-party partners; availability and eligibility are set by
            each partner and may change without notice.
          </p>
        </div>
      </div>
    </footer>
  );
}
