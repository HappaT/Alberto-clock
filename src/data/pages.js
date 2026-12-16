// One list of every page, used by the Footer and the Site Map page.
// Add a page here and it appears in both places.
export const pageGroups = [
  {
    title: 'Main',
    icon: 'bi-house',
    pages: [
      { path: '/', label: 'Home', description: 'Welcome to Alberto Watch Company.' },
    ],
  },
  {
    title: 'Shop',
    icon: 'bi-bag',
    pages: [
      { path: '/products', label: 'Products', description: 'Browse watches and clocks by line-up.' },
      { path: '/price-list', label: 'Price List', description: 'Prices for every watch in the collection.' },
    ],
  },
  {
    title: 'Discover',
    icon: 'bi-compass',
    pages: [
      { path: '/technology', label: 'Technology', description: 'What makes a watch tick.' },
      { path: '/gallery', label: 'Gallery', description: 'Photos of our timepieces.' },
    ],
  },
  {
    title: 'Visit and help',
    icon: 'bi-life-preserver',
    pages: [
      { path: '/store-locator', label: 'Store Locator', description: 'Find your nearest store.' },
      { path: '/support', label: 'Support', description: 'Repairs, appraisals and FAQs.' },
      { path: '/site-map', label: 'Site Map', description: 'Every page in one place.' },
    ],
  },
  {
    title: 'Company',
    icon: 'bi-building',
    pages: [
      { path: '/about', label: 'About Us', description: 'Who we are and what we do.' },
      { path: '/contact', label: 'Contact Us', description: 'Send us a message or find our details.' },
    ],
  },
]

export const allPages = pageGroups.flatMap((group) => group.pages)