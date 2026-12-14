import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface RouteSeo {
  title: string;
  description: string;
}

const ROUTE_SEO_MAP: Record<string, RouteSeo> = {
  '/': {
    title: 'OOH JAY — Plumbing & Construction',
    description:
      'Dependable plumbers and builders in Nigeria. Leak repairs, quiet water pumps, modern bathrooms, and new-build plumbing across Abeokuta, Lagos, and beyond.',
  },
  '/services': {
    title: 'Services — OOH JAY Plumbing & Construction',
    description:
      'Leak fixes, strong water pressure, bathroom and kitchen fitting, water heaters, drainage repairs, and support for homeowners abroad.',
  },
  '/work': {
    title: 'Our Work — OOH JAY Plumbing & Construction',
    description:
      'Real photos of bathrooms, clean water pumps, kitchen piping, and new builds we have finished across Abeokuta, Lagos, and Nigeria.',
  },
  '/about': {
    title: 'About Us — OOH JAY Plumbing & Construction',
    description:
      'Meet OOH JAY: qualified plumbers working from Abiola Way, Abeokuta across Lagos and Nigeria with honest quotes and tidy workmanship since 2014.',
  },
  '/pricing': {
    title: 'Pricing — OOH JAY Plumbing & Construction',
    description:
      'Clear written quotes before work starts, store receipts for every material bought, and reliable workmanship across Abeokuta, Lagos, and beyond.',
  },
  '/process': {
    title: 'How We Work — OOH JAY Plumbing & Construction',
    description:
      'From your first WhatsApp message to pressure testing every pipe before tiling and leaving your home clean.',
  },
  '/contact': {
    title: 'Contact Us — OOH JAY Plumbing & Construction',
    description:
      'Call or WhatsApp +234 903 138 6928 for urgent leaks, honest quotes, and plumbing visits in Abeokuta, Lagos, and nationwide.',
  },
};

export const SeoHead: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = ROUTE_SEO_MAP[pathname] || ROUTE_SEO_MAP['/'];
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const fullUrl = typeof window !== 'undefined' ? window.location.href : '';

    // 1. Update Title
    document.title = seo.title;

    // 2. Helper to set or create meta
    const setMeta = (nameAttr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${nameAttr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(nameAttr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 3. Update Standard Meta
    setMeta('name', 'description', seo.description);

    // 4. Update OpenGraph Tags
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    if (fullUrl) {
      setMeta('property', 'og:url', fullUrl);
    }
    setMeta('property', 'og:site_name', 'OOH JAY');
    setMeta('property', 'og:type', 'website');
    if (origin) {
      setMeta('property', 'og:image', `${origin}/og-image.jpg`);
      setMeta('property', 'og:image:secure_url', `${origin}/og-image.jpg`);
    }

    // 5. Update Twitter Tags
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:site', '@oohjayplumbing');
    setMeta('name', 'twitter:creator', '@oohjayplumbing');
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    if (origin) {
      setMeta('name', 'twitter:image', `${origin}/og-image.jpg`);
    }

    // 6. Update Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    if (fullUrl) {
      canonical.setAttribute('href', fullUrl);
    }
  }, [pathname]);

  return null;
};
