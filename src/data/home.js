// Text content for the Home page. Edit the wording here; no other file needs to change.

// "How we can help" cards
export const services = [
  {
    icon: 'bi-bag-check',
    title: 'Retail',
    text: 'Browse a carefully chosen range of new watches from trusted makers, from refined dress pieces to rugged everyday companions. Our team helps you find a style that suits your wrist, your budget and your daily routine.',
  },
  {
    icon: 'bi-tools',
    title: 'Repair',
    text: 'From battery changes and strap replacements to full movement servicing, our watchmakers treat every piece with patience and care. Each repair is checked and tested before it returns to your wrist.',
  },
  {
    icon: 'bi-search-heart',
    title: 'Appraisal',
    text: 'Thinking of selling, insuring or simply curious about a watch you own? We assess condition, authenticity and market value, then give you a clear, honest written valuation you can trust.',
  },
]

// Brand Collection tiles. Each tile shows the brand name as styled text and links to that
// brand in the Gallery (the name must match a brand in gallery.json). `style` picks the
// typography in Home.css (.brand-rolex, .brand-patek ...).
export const brands = [
  { name: 'Rolex', tag: '', style: 'rolex' },
  { name: 'Patek Philippe', tag: 'Genève', style: 'patek' },
  { name: 'Audemars Piguet', tag: '', style: 'ap' },
  { name: 'Cartier', tag: 'Paris', style: 'cartier' },
  { name: 'Vacheron Constantin', tag: 'Genève', style: 'vacheron' },
  { name: 'Hublot', tag: 'Geneve', style: 'hublot' },
]

// Customer reviews. These are sample reviews: replace the names and wording with real ones.
export const testimonials = [
  {
    name: 'Chinedu Okafor',
    place: 'Lagos',
    text: "My grandfather's watch had not run in twenty years. The team serviced it with real patience, and it keeps perfect time again. I could not be happier.",
  },
  {
    name: 'Amara Bello',
    place: 'Abuja',
    text: 'The appraisal was thorough and completely honest. They explained every detail of the valuation in writing, and I trusted them from the very first visit.',
  },
  {
    name: 'Daniel Carter',
    place: 'Singapore',
    text: 'Ordering from overseas felt risky, but the updates were clear and the watch arrived exactly as described, carefully packaged and perfectly handled.',
  },
]
