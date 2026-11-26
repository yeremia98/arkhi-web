'use client'

import { BORDER, SHADOW, TRANSITION } from '@/lib/constants'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

const variants = {
  primary:
    'bg-[#F59E0B] text-[#111827] border-[#111827]',
  secondary:
    'bg-[#FAFAF8] text-[#111827] border-[#111827]',
  ghost: 'bg-transparent text-[#111827] border-transparent shadow-none hover:underline',
  accent:
    'bg-[#C9A45C] text-[#111827] border-[#111827]',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
}: ButtonProps) {
  const isGhost = variant === 'ghost'
  return (
    <button
      onClick={onClick}
      className={`
        font-bold ${BORDER.thick} ${variants[variant]} ${sizes[size]}
        ${isGhost ? '' : `${SHADOW.button} ${TRANSITION}`}
        ${className}
      `}
    >
      {children}
    </button>
  )
}
