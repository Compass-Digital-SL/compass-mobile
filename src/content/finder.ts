import { tiers, type Tier } from './content'

export type Priority = 'capture' | 'endurance' | 'work' | 'value'
export type Budget = 'lean' | 'balanced' | 'premium'
export type Ecosystem = 'ios' | 'android' | 'either'

export interface FinderAnswers {
  priority: Priority
  budget: Budget
  ecosystem: Ecosystem
}

export interface Option<T extends string> {
  value: T
  label: string
  hint: string
}

export const finderSteps = [
  {
    key: 'priority',
    question: 'What matters most to you?',
    options: [
      { value: 'capture', label: 'Capture', hint: 'Photos and video' },
      { value: 'endurance', label: 'Endurance', hint: 'Battery and longevity' },
      { value: 'work', label: 'Work', hint: 'Productivity and security' },
      { value: 'value', label: 'Value', hint: 'Spend wisely' },
    ] satisfies Option<Priority>[],
  },
  {
    key: 'budget',
    question: 'How do you want to spend?',
    options: [
      { value: 'lean', label: 'Keep it lean', hint: 'Essentials first' },
      { value: 'balanced', label: 'Balanced', hint: 'Best of both' },
      { value: 'premium', label: 'No compromise', hint: 'Top of the range' },
    ] satisfies Option<Budget>[],
  },
  {
    key: 'ecosystem',
    question: 'Which platform are you on?',
    options: [
      { value: 'ios', label: 'iOS', hint: 'Staying put' },
      { value: 'android', label: 'Android', hint: 'Staying put' },
      { value: 'either', label: 'Open to either', hint: 'Show me both' },
    ] satisfies Option<Ecosystem>[],
  },
] as const

export interface Recommendation {
  tier: Tier
  reason: string
  platformNote: string
}

const byId = (id: Tier['id']) => tiers.find((t) => t.id === id)!

/** Illustrative recommendation logic for the concept. */
export function recommend({ priority, budget, ecosystem }: FinderAnswers): Recommendation {
  let id: Tier['id']
  let reason: string

  if (budget === 'premium') {
    id = 'flagship'
    reason =
      priority === 'value'
        ? 'You asked for no compromises; we would still show you last year’s flagships side by side.'
        : 'You asked for no compromises, so start with the strongest hardware and longest support.'
  } else if (budget === 'balanced') {
    if (priority === 'capture') {
      id = 'refurbished'
      reason = 'Flagship-class cameras without flagship pricing: a graded refurbished device is the sweet spot.'
    } else {
      id = 'everyday'
      reason = 'A balanced phone covers your priority well and stays smooth for years.'
    }
  } else {
    if (priority === 'capture' || priority === 'work') {
      id = 'refurbished'
      reason = 'On a lean budget, a certified refurbished flagship gives you more camera and performance per spend.'
    } else {
      id = 'value'
      reason = 'The essentials done properly, without paying for features you will not use.'
    }
  }

  const platformNote =
    ecosystem === 'either'
      ? 'We would shortlist options on both platforms so you can compare.'
      : `We would keep the shortlist on ${ecosystem === 'ios' ? 'iOS' : 'Android'} so your apps and data move across easily.`

  return { tier: byId(id), reason, platformNote }
}
