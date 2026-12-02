'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Laptop, Moon, Sun } from 'lucide-react'

const themes = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Laptop },
] as const

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) return <div className="h-8 w-[6.5rem]" aria-hidden="true" />

  return (
    <div role="group" aria-label="Color theme" className="flex w-fit items-center border p-0.5">
      {themes.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={`${label} theme`}
          aria-pressed={theme === value}
          title={label}
          onClick={() => setTheme(value)}
          className={`flex h-7 w-8 items-center justify-center transition-colors hover:text-target ${theme === value ? 'bg-secondary text-target' : 'text-text/60'}`}
        >
          <Icon size={15} aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
