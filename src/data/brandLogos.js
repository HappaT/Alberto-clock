// Small brand logo that pops up on a watch card. Files live in src/assets/brands/.
// The file name is the brand name in lowercase with dashes (for example "patek-philippe.svg").
// To add a brand: drop a logo file into that folder; the brand name must match watches.json.
const files = import.meta.glob('../assets/brands/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const logos = {}
for (const [path, url] of Object.entries(files)) {
  const file = path
    .split('/')
    .pop()
    .replace(/\.[a-z0-9]+$/, '')
  logos[file] = url
}

export const brandLogo = (brand) => logos[slug(brand)] || ''
