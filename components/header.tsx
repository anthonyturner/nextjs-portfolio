'use client'

import { useActiveSectionContext } from '@/context/active-section-context'
import { links } from '@/lib/data'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef, type JSX } from 'react'

const navLink =
  'relative block whitespace-nowrap rounded-full px-2 py-1.5 leading-4 hover:text-gray-950 transition dark:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 dark:focus-visible:outline-amber-300 lg:px-3 lg:py-2'

function alignInitialFragment(header: HTMLElement): (() => void) | undefined {
  if (!window.location.hash) return

  const initialUrl = window.location.href
  const controller = new AbortController()
  const { signal } = controller
  let frame: number | undefined
  const cancel = () => {
    controller.abort()
    if (frame !== undefined) window.cancelAnimationFrame(frame)
  }

  for (const event of ['pointerdown', 'wheel', 'keydown', 'resize', 'hashchange', 'popstate']) {
    window.addEventListener(event, cancel, { passive: true, signal })
  }

  const align = () => {
    void document.fonts.ready.then(() => {
      if (signal.aborted) return

      frame = window.requestAnimationFrame(() => {
        const target = document.querySelector('main > section:target')
        if (target && window.location.href === initialUrl) {
          const top = target.getBoundingClientRect().top
          if (top < header.getBoundingClientRect().bottom || top >= window.innerHeight) {
            target.scrollIntoView({ behavior: 'instant', block: 'start' })
          }
        }
        cancel()
      })
    }, cancel)
  }

  // Fonts and the wrapped header can shift a fragment after the browser first scrolls to it.
  if (document.readyState === 'complete') align()
  else window.addEventListener('load', align, { once: true, signal })

  return cancel
}

export default function Header(): JSX.Element {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext()
  const headerRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isCaseStudiesIndex = pathname === '/case-studies'
  const isCaseStudies = isCaseStudiesIndex || pathname.startsWith('/case-studies/')

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return

    const root = document.documentElement
    const updateScrollOffset = () => {
      root.style.setProperty('--portfolio-header-height', `${header.offsetHeight}px`)
    }
    const observer = new ResizeObserver(updateScrollOffset)
    updateScrollOffset()
    observer.observe(header)
    const cancelInitialAlignment = alignInitialFragment(header)

    return () => {
      cancelInitialAlignment?.()
      observer.disconnect()
      root.style.removeProperty('--portfolio-header-height')
    }
  }, [])

  return (
    <header ref={headerRef} className="sticky top-0 z-[999] -mx-4 mb-4 sm:mb-12 lg:mx-0 lg:mb-16 lg:pt-6">
      <motion.nav
        aria-label="Portfolio"
        className="mx-auto flex min-h-24 w-full items-center justify-center
          border border-white/40 bg-white/95 px-1 py-1 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem]
          dark:border-gray-700 dark:bg-gray-900 lg:min-h-[3.25rem] lg:w-fit lg:max-w-full lg:rounded-3xl lg:px-2"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <ul className="flex min-w-0 max-w-[23rem] flex-wrap items-center justify-center text-[0.9rem] font-medium text-gray-600 dark:text-gray-300 lg:max-w-full lg:gap-1">
          {links.map((link) => {
            const isActive = isHome && link.name === activeSection
            return (
              <li key={link.hash}>
                <Link
                  className={`${navLink} isolate ${isActive ? 'text-gray-950 dark:text-white' : ''}`}
                  href={isHome ? link.hash : `/${link.hash}`}
                  onClick={() => {
                    setActiveSection(link.name)
                    setTimeOfLastClick(Date.now())
                  }}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      className="absolute inset-0 -z-10 rounded-full bg-gray-100 dark:bg-gray-700"
                      layoutId="activeSection"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            )
          })}
          <li>
            <Link
              className={`${navLink} ${isCaseStudies ? 'bg-gray-100 text-gray-950 dark:bg-gray-700 dark:text-white' : ''}`}
              href="/case-studies"
              aria-current={isCaseStudiesIndex ? 'page' : undefined}
            >
              Case Studies
            </Link>
          </li>
        </ul>
      </motion.nav>
    </header>
  )
}
