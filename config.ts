export const SMARTLINK_URL =
  'https://data527.click/d523ccc9ae5f179c15c2/c1d841291d/?placementName=nfreash';

export const SITE_NAME = 'FreebieNest';
export const SITE_TAGLINE = 'Discover Amazing Freebies, Rewards & Special Deals';

export const CATEGORIES = [
  'Free Samples',
  'Giveaways',
  'Rewards',
  'Gift Cards',
  'Special Deals',
  'Free Trials',
  'Digital Freebies',
  'Trending Offers',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Offer {
  id: number;
  title: string;
  description: string;
  category: Category;
  countries: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  trending?: boolean;
}
