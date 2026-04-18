import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  erro?: string
}

export const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, erro, className = '', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}
        <input
          ref={ref}
          className={`
            w-full px-3 py-2.5 rounded-xl border text-sm
            focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
            disabled:bg-gray-50 disabled:text-gray-400
            ${erro ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'}
            ${className}
          `}
          {...props}
        />
        {erro && <span className="text-xs text-red-600">{erro}</span>}
      </div>
    )
  }
)
Input.displayName = 'Input'
