export interface ValuePillar {
  id: string
  title: string
  description: string
  color: string
}

export interface Feature {
  id: string
  title: string
  description: string
  imagePosition: 'left' | 'right'
  details: string[]
}

export interface Testimonial {
  id: string
  company: string
  quote: string
  link: string
}

export interface FAQItem {
  id: string
  question: string
  answer: string
}

export interface Module {
  id: string
  title: string
  items: string[]
  icon: string
}

export interface PricingPlan {
  id: string
  name: string
  price: string
  users: string
  description: string
  featured: boolean
  details: string[]
}

export interface PainPoint {
  id: string
  title: string
  description: string
  icon: string
}

export interface Benefit {
  icon: string
  title: string
  description: string
}
