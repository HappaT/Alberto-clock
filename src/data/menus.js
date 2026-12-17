// Tiles shown inside the four hover/dropdown menus of the navigation bar.
// Images live in src/assets/menu/<menu>/<id>.<jpg|svg>. To change a tile, replace that file
// (keep the same file name) or edit the entries below.

const lineupImages = import.meta.glob('../assets/menu/lineup/*', {
  eager: true,
  query: '?url',
  import: 'default',
})
const galleryImages = import.meta.glob('../assets/menu/gallery/*', {
  eager: true,
  query: '?url',
  import: 'default',
})
const technologyImages = import.meta.glob('../assets/menu/technology/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

// finds ../assets/menu/<folder>/<id>.<any extension>
const pick = (images, id) => {
  const slug = id.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const hit = Object.keys(images).find((path) => /\/([^/]+)\.[a-z0-9]+$/.exec(path)?.[1] === slug)
  return hit ? images[hit] : ''
}

const withImages = (images, list) => list.map((item) => ({ ...item, image: pick(images, item.id) }))

// Products menu: shop by line-up
export const lineupTiles = withImages(lineupImages, [
  { id: 'luxury', name: 'Luxury' },
  { id: 'vintage', name: 'Vintage' },
  { id: 'smart', name: 'Smart Watches' },
  { id: 'everyday', name: 'Everyday' },
  { id: 'clocks', name: 'Clocks' },
]).map((t) => ({ ...t, to: `/products?lineup=${t.id}` }))

// Gallery menu: browse by brand (the id must match the brand name used in gallery.json)
export const galleryTiles = withImages(galleryImages, [
  { id: 'Rolex', name: 'Rolex' },
  { id: 'Patek Philippe', name: 'Patek Philippe' },
  { id: 'Audemars Piguet', name: 'Audemars Piguet' },
  { id: 'Cartier', name: 'Cartier' },
  { id: 'Vacheron Constantin', name: 'Vacheron Constantin' },
  { id: 'Hublot', name: 'Hublot' },
  { id: 'Richard Mille', name: 'Richard Mille' },
  { id: 'Omega', name: 'Omega' },
  { id: 'Breitling', name: 'Breitling' },
  { id: 'IWC', name: 'IWC' },
  { id: 'Jaeger-LeCoultre', name: 'Jaeger-LeCoultre' },
  { id: 'TAG Heuer', name: 'TAG Heuer' },
  { id: 'Panerai', name: 'Panerai' },
  { id: 'Zenith', name: 'Zenith' },
  { id: 'Grand Seiko', name: 'Grand Seiko' },
  { id: 'Longines', name: 'Longines' },
  { id: 'Blancpain', name: 'Blancpain' },
  { id: 'clocks', name: 'Clocks' },
]).map((t) => ({ ...t, to: `/gallery?brand=${encodeURIComponent(t.id)}` }))

// Technology menu: explore by topic
export const technologyTiles = withImages(technologyImages, [
  { id: 'movement', name: 'Movement' },
  { id: 'smart', name: 'Smart features' },
  { id: 'materials', name: 'Materials' },
  { id: 'durable', name: 'Built to last' },
]).map((t) => ({ ...t, to: `/technology?topic=${t.id}` }))

// Store Locator menu: find a store by city (no photos, just an icon)
export const storeTiles = [
  { id: 'all', name: 'All', icon: 'grid-fill' },
  { id: 'lagos', name: 'Lagos', icon: 'geo-alt-fill' },
  { id: 'abuja', name: 'Abuja', icon: 'geo-alt-fill' },
  { id: 'port-harcourt', name: 'Port Harcourt', icon: 'geo-alt-fill' },
  { id: 'ibadan', name: 'Ibadan', icon: 'geo-alt-fill' },
].map((t) => ({
  ...t,
  to: t.id === 'all' ? '/store-locator' : `/store-locator?city=${encodeURIComponent(t.name)}`,
}))
