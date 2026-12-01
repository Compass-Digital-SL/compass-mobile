/**
 * SAMPLE PRODUCT DATA: fictional concept devices.
 *
 * Names, taglines, feature labels and prices are demo values for a
 * fictional retailer. They are not real products, offers or manufacturer
 * specifications, and must be replaced before any real-world launch.
 */
export const products = [
  {
    id: 'nova-one-pro',
    name: 'Nova One Pro',
    category: 'smartphones',
    tagline: 'Our most capable everyday camera phone.',
    features: ['Triple-lens camera', 'Large display', 'All-day focus'],
    samplePrice: 1099, // SAMPLE PRICE: replace before launch
    image: './assets/products/nova-one-pro.jpg',
    alt: 'Nova One Pro concept smartphone shown from the back with a triple camera',
    silhouette: 'phone',
    featured: true,
    matches: ['camera', 'performance'],
  },
  {
    id: 'nova-one',
    name: 'Nova One',
    category: 'smartphones',
    tagline: 'Everything you need, nothing you do not.',
    features: ['Dual camera', 'Compact build', 'Long-lasting battery'],
    samplePrice: 699, // SAMPLE PRICE: replace before launch
    image: './assets/products/nova-one.jpg',
    alt: 'Nova One concept smartphone in a soft ice-blue finish',
    silhouette: 'phone',
    matches: ['battery', 'value'],
  },
  {
    id: 'nova-fold',
    name: 'Nova Fold',
    category: 'smartphones',
    tagline: 'A phone that opens into a small canvas.',
    features: ['Folding display', 'Multitasking', 'Pocket-sized'],
    samplePrice: 1599, // SAMPLE PRICE: replace before launch
    image: './assets/products/nova-fold.jpg',
    alt: 'Nova Fold concept phone half open, showing its inner display',
    silhouette: 'fold',
    matches: ['performance'],
  },
  {
    id: 'nova-tab-air',
    name: 'Nova Tab Air',
    category: 'tablets',
    tagline: 'Room to think, sketch and unwind.',
    features: ['Thin and light', 'Stylus ready', 'Bright display'],
    samplePrice: 599, // SAMPLE PRICE: replace before launch
    image: './assets/products/nova-tab-air.jpg',
    alt: 'Nova Tab Air concept tablet standing upright',
    silhouette: 'tablet',
    matches: ['performance', 'value'],
  },
  {
    id: 'nova-watch',
    name: 'Nova Watch',
    category: 'wearables',
    tagline: 'A little more in sync, every day.',
    features: ['Activity rings', 'Notifications', 'Swappable bands'],
    samplePrice: 329, // SAMPLE PRICE: replace before launch
    image: './assets/products/nova-watch.jpg',
    alt: 'Nova Watch concept smartwatch with a midnight band',
    silhouette: 'watch',
    matches: ['battery'],
  },
  {
    id: 'nova-buds',
    name: 'Nova Buds',
    category: 'audio',
    tagline: 'Clear sound that disappears into your day.',
    features: ['Noise reduction', 'Pocket case', 'Quick pairing'],
    samplePrice: 179, // SAMPLE PRICE: replace before launch
    image: './assets/products/nova-buds.jpg',
    alt: 'Nova Buds concept earbuds resting in their open charging case',
    silhouette: 'buds',
    matches: ['value', 'camera'],
  },
]

export const productCategories = [
  { id: 'all', label: 'All' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'tablets', label: 'Tablets' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'audio', label: 'Audio' },
]
