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
  },
]

/**
 * Device finder preferences (demo only). Each maps to a primary sample
 * product and alternates from the list above. This is illustrative logic
 * for the concept, not a personalised matching engine.
 */
export const finderPreferences = [
  {
    id: 'camera',
    label: 'Camera',
    hint: 'Photos, video, ideas',
    pick: 'nova-one-pro',
    alternates: ['nova-fold', 'nova-one'],
    reason: 'A good place to start if you photograph everything: a phone built around its camera system.',
  },
  {
    id: 'battery',
    label: 'Battery',
    hint: 'Long days, fewer chargers',
    pick: 'nova-one',
    alternates: ['nova-watch', 'nova-tab-air'],
    reason: 'A compact everyday phone with a focus on lasting from morning to late evening.',
  },
  {
    id: 'performance',
    label: 'Performance',
    hint: 'Multitasking and big screens',
    pick: 'nova-fold',
    alternates: ['nova-tab-air', 'nova-one-pro'],
    reason: 'More screen and more room to run apps side by side when one window is not enough.',
  },
  {
    id: 'value',
    label: 'Everyday value',
    hint: 'The essentials, done well',
    pick: 'nova-one',
    alternates: ['nova-buds', 'nova-tab-air'],
    reason: 'The essentials, done well, without paying for features you are unlikely to use.',
  },
]

export const getProduct = (id) => products.find((p) => p.id === id)

export const productCategories = [
  { id: 'all', label: 'All' },
  { id: 'smartphones', label: 'Smartphones' },
  { id: 'tablets', label: 'Tablets' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'audio', label: 'Audio' },
]
