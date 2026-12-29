'use client'

import { useActiveSectionContext } from '@/context/active-section-context'
import { links } from '@/lib/data'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { JSX } from 'react'

const navLink =
  'relative block whitespace-nowrap rounded-full px-2 py-1.5 leading-4 hover:text-gray-950 transition dark:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 dark:focus-visible:outline-amber-300 lg:px-3 lg:py-2'

export default function Header(): JSX.Element {
  const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext()
  const pathname = usePathname()
  const isHome = pathname === '/'
  const isCaseStudiesIndex = pathname === '/case-studies'
  const isCaseStudies = isCaseStudiesIndex || pathname.startsWith('/case-studies/')

  return (
    <header className="relative z-[999]">
      <motion.nav
        aria-label="Portfolio"
        className="fixed top-0 left-1/2 flex min-h-24 w-full -translate-x-1/2 items-center justify-center
          border border-white/40 bg-white/95 px-1 py-1 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem]
          dark:border-gray-700 dark:bg-gray-900 lg:top-6 lg:min-h-[3.25rem] lg:w-[54rem] lg:rounded-full"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <ul className="flex max-w-[23rem] flex-wrap items-center justify-center text-[0.9rem] font-medium text-gray-600 dark:text-gray-300 lg:max-w-none lg:flex-nowrap lg:gap-1">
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
