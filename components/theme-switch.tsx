'use client'

import { themeStorageKey } from '@/lib/theme'
import { useEffect, useState, type JSX } from 'react'
import { BsMoon, BsSun } from 'react-icons/bs'

export default function ThemeSwitch(): JSX.Element {
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = (): void => {
    const nextIsDark = document.documentElement.classList.toggle('dark')
    setIsDark(nextIsDark)

    try {
      window.localStorage.setItem(themeStorageKey, nextIsDark ? 'dark' : 'light')
    } catch {
      return
    }
  }

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={isDark}
      className="fixed bottom-5 right-5 bg-white w-[3rem] h-[3rem]
    bg-opacity-80 backdrop-blur-[0.5rem]
    border border-white border-opacity-40
    shadow-2xl rounded-full
    flex items-center justify-center
    hover:scale-[1.5] active:scale-105 transition-transform
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-700
    dark:border-gray-500 dark:bg-gray-900 dark:text-gray-100 dark:focus-visible:outline-amber-300"
      onClick={toggleTheme}
    >
      <BsSun aria-hidden="true" className="dark:hidden" />
      <BsMoon aria-hidden="true" className="hidden dark:block" />
    </button>
  )
}
