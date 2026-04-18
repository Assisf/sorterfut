import type { ButtonHTMLAttributes } from 'react'

type Variante = 'primary' | 'secondary' | 'danger' | 'ghost'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante
  fullWidth?: boolean
}

const classes: Record<Variante, string> = {
  primary:
    'bg-green-600 text-white hover:bg-green-700 active:bg-green-800 disabled:bg-green-300',
  secondary:
    'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 active:bg-gray-100 disabled:text-gray-300',
  danger:
    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 disabled:bg-red-300',
  ghost:
    'text-gray-600 hover:bg-gray-100 active:bg-gray-200 disabled:text-gray-300',
}

export function Button({ variante = 'secondary', fullWidth, className = '', children, ...props }: Props) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        px-4 py-2.5 rounded-xl font-medium text-sm
        transition-colors duration-100 cursor-pointer
        disabled:cursor-not-allowed
        ${classes[variante]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
