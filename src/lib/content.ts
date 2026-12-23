// Content access layer. Pages read content only through these functions.
// Phase 1: they return static data. Later (Sanity CMS), only this file changes.

export interface LinkItem {
  label: string;
  href: string;
}

export interface LinkGroup {
  title: string;
  links: LinkItem[];
}

export function getNavLinks(): LinkItem[] {
  return [
    { label: 'Laptops', href: '/laptops' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];
}

export function getFooterGroups(): LinkGroup[] {
  return [
    {
      title: 'Rentals',
      links: [
        { label: 'Laptop models', href: '/laptops' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'How it works', href: '/#how' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Solutions', href: '/solutions' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ];
}
