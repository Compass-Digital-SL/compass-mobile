/**
 * Page copy. Everything here is concept copy for a fictional brand:
 * no prices, ratings, statistics, testimonials or real product claims.
 */

export type ScreenVariant = 'north' | 'capture' | 'endurance' | 'work' | 'value'

export interface Bearing {
  id: Exclude<ScreenVariant, 'north'>
  cardinal: 'N' | 'E' | 'S' | 'W'
  degrees: number
  title: string
  lede: string
  lookFor: string[]
}

export const bearings: Bearing[] = [
  {
    id: 'capture',
    cardinal: 'N',
    degrees: 0,
    title: 'Capture',
    lede: 'For people who frame everything: trips, food, kids, light on a wall.',
    lookFor: [
      'A larger main sensor and optical stabilisation for low light',
      'A dedicated telephoto lens if you shoot from a distance',
      'Video features you will actually use, not just headline numbers',
    ],
  },
  {
    id: 'endurance',
    cardinal: 'E',
    degrees: 90,
    title: 'Endurance',
    lede: 'For long days, long flights and anyone tired of hunting for a socket.',
    lookFor: [
      'An efficient chip and display, not only a big battery',
      'Charging that suits how you live: fast, wireless or both',
      'A long software support window so the phone ages well',
    ],
  },
  {
    id: 'work',
    cardinal: 'S',
    degrees: 180,
    title: 'Work',
    lede: 'For inboxes, spreadsheets, calls on the move and a dozen apps at once.',
    lookFor: [
      'Memory headroom so apps stay open in the background',
      'Enough storage for files you cannot afford to offload',
      'Regular security updates and a durable build',
    ],
  },
  {
    id: 'value',
    cardinal: 'W',
    degrees: 270,
    title: 'Value',
    lede: 'For people who want the right phone, not the most expensive one.',
    lookFor: [
      'Last-generation flagships that still feel current',
      'Certified refurbished devices with a clear grading',
      'Total cost of ownership, including trade-in and accessories',
    ],
  },
]

export interface Layer {
  id: string
  name: string
  note: string
}

/** Ordered top (front) to bottom (back). */
export const layers: Layer[] = [
  {
    id: 'glass',
    name: 'Cover glass',
    note: 'The first line of defence. Ask how it handles scratches and drops, and budget for a case either way.',
  },
  {
    id: 'display',
    name: 'Display',
    note: 'Brightness matters outdoors; a smooth refresh rate makes everyday scrolling feel effortless.',
  },
  {
    id: 'chip',
    name: 'Chip & memory',
    note: 'Decides how quickly the phone feels today and how gracefully it ages over the years ahead.',
  },
  {
    id: 'camera',
    name: 'Camera module',
    note: 'Sensor size and processing count for more than the megapixel figure printed on the box.',
  },
  {
    id: 'battery',
    name: 'Battery',
    note: 'Real-world endurance comes from capacity and efficiency working together.',
  },
]

export interface Tier {
  id: 'flagship' | 'everyday' | 'value' | 'refurbished'
  name: string
  bearing: string
  variant: ScreenVariant
  summary: string
  forWho: string
  expect: string[]
}

export const tiers: Tier[] = [
  {
    id: 'flagship',
    name: 'Flagship',
    bearing: 'N 000°',
    variant: 'capture',
    summary: 'The best cameras, the brightest displays and the longest support windows.',
    forWho: 'You want no compromises and plan to keep the phone for years.',
    expect: ['Multi-lens camera systems', 'Premium materials', 'Top-tier performance'],
  },
  {
    id: 'everyday',
    name: 'Everyday',
    bearing: 'E 090°',
    variant: 'endurance',
    summary: 'Balanced performance that stays smooth, with the features most people use daily.',
    forWho: 'You want a dependable phone that simply gets on with it.',
    expect: ['Strong all-round cameras', 'All-day battery focus', 'Clean, fast software'],
  },
  {
    id: 'value',
    name: 'Value',
    bearing: 'S 180°',
    variant: 'value',
    summary: 'The essentials done well, chosen for reliability rather than spec-sheet noise.',
    forWho: 'You need calls, messages, maps and photos, done properly.',
    expect: ['Sensible displays', 'Reliable batteries', 'Core apps, no fuss'],
  },
  {
    id: 'refurbished',
    name: 'Certified Refurbished',
    bearing: 'W 270°',
    variant: 'work',
    summary: 'Flagship-class phones, inspected and graded, for people who think in total cost.',
    forWho: 'You want premium hardware and a lighter footprint.',
    expect: ['Clear cosmetic grading', 'Inspected and reset', 'Premium hardware, second life'],
  },
]

export interface Service {
  id: string
  name: string
  text: string
}

export const services: Service[] = [
  {
    id: 'trade-in',
    name: 'Trade-in appraisal',
    text: 'Bring your current phone into the decision. An honest appraisal, then a clean data wipe.',
  },
  {
    id: 'payment',
    name: 'Flexible payment',
    text: 'Spread the cost in a way that suits you, with every term spelled out before you commit.',
  },
  {
    id: 'delivery',
    name: 'International delivery',
    text: 'Tracked shipping to customers abroad, with clear duties information at checkout.',
  },
  {
    id: 'setup',
    name: 'Setup & data transfer',
    text: 'Photos, chats and contacts moved across, so the new phone feels like yours on day one.',
  },
  {
    id: 'care',
    name: 'Repair & care',
    text: 'Screen, battery and port repairs, plus advice on protection that is actually worth it.',
  },
]
