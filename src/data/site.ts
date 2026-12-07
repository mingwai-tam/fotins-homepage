export interface SitePage {
  title: string;
  navLabel: string;
  href: string;
  heading: string;
  description: string;
  content: string;
}

export const SITE_NAME = 'Fotins';
export const COMPANY_NAME = 'Fotins Consulting Limited';
export const SITE_URL = 'https://www.fotins.com';

export const SITE_PAGES: SitePage[] = [
  {
    title: 'Fotins',
    navLabel: 'Home',
    href: '/',
    heading: 'Fotins Consulting Limited',
    description: 'Fotins Consulting Limited',
    content:
      'Fotins Consulting Limited provides management consulting and business advisory services. The company offers strategic guidance, operational support, and team management solutions to technology and AI-related businesses. Our services include people management support, cross-functional team coordination, process improvement, and business strategy development. We work with international teams across different regions and cultures, helping companies improve efficiency and achieve their operational goals. The business was recently incorporated to formalise these consulting activities.',
  },
  {
    title: 'Fotins - Contact',
    navLabel: 'Contact',
    href: '/contact',
    heading: 'Contact Us',
    description: 'Contact Us',
    content:
      'Fotins Consulting Limited. Incorporated: 29 June 2026. Email: ming@fotins.com',
  },
];
