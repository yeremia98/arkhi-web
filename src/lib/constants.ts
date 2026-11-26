export const THEME = {
  bg: 'bg-[#FAFAF8]',
  fg: 'text-[#111827]',
  border: 'border-[#111827]',
  accent: '#C9A45C',
  accentBg: 'bg-[#C9A45C]',
  cta: '#F59E0B',
  ctaBg: 'bg-[#F59E0B]',
  green: '#16A34A',
  greenBg: 'bg-[#16A34A]',
} as const

export const BORDER = {
  thick: 'border-4',
  medium: 'border-2',
} as const

export const SHADOW = {
  card: 'shadow-[6px_6px_0px_0px_#111827]',
  cardHover:
    'hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#111827]',
  button:
    'shadow-[4px_4px_0px_0px_#111827] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#111827]',
  buttonLg:
    'shadow-[6px_6px_0px_0px_#111827] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_#111827]',
  image: 'shadow-[6px_6px_0px_0px_#111827]',
} as const

export const TRANSITION = 'transition-all'

export const SECTION = {
  wrapper: 'border-b-4 border-[#111827] bg-[#FAFAF8] py-16 sm:py-20',
  inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  header: 'max-w-3xl mx-auto text-center mb-12',
  title: 'text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4',
  description: 'text-lg text-[#111827]/70 font-medium',
  grid: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6',
} as const

export const CARD = {
  base: `border-4 border-[#111827] bg-[#FAFAF8] p-6 sm:p-8 ${SHADOW.card} ${TRANSITION} h-full flex flex-col`,
  hover: `${SHADOW.cardHover}`,
  colored: (color: string) =>
    `${color} border-4 border-[#111827] p-6 sm:p-8 ${SHADOW.card} ${SHADOW.cardHover} ${TRANSITION} h-full flex flex-col`,
} as const

export const NAV_LINKS = ['Solusi', 'Fitur', 'Testimoni', 'Harga', 'FAQ'] as const
