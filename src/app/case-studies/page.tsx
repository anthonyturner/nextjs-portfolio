import { caseStudies } from '@/lib/data'
import type { Metadata } from 'next'
import Link from 'next/link'
import type { JSX } from 'react'
import { FaArrowRight } from 'react-icons/fa'

const title = 'Case Studies | Anthony Turner'
const description = 'Read about the engineering decisions and results behind Anthony Turner’s portfolio projects.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/case-studies' },
  openGraph: { title, description, url: '/case-studies' },
  twitter: { title, description, card: 'summary_large_image' },
}

export default function CaseStudiesPage(): JSX.Element {
  return (
    <main className="mx-auto mb-20 w-full max-w-[45rem]">
      <h1 className="text-3xl font-semibold leading-tight text-gray-950 dark:text-gray-100 sm:text-4xl">
        Case Studies
      </h1>
      <ul className="mt-8 space-y-4" role="list">
        {caseStudies.map(({ slug, projectName, title, metaDescription }) => (
          <li key={slug}>
            <Link
              href={`/case-studies/${slug}`}
              className="group block rounded-lg border border-black/5 bg-gray-100 p-5 transition hover:border-gray-300
                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600
                dark:border-gray-700 dark:bg-gray-900 dark:hover:border-gray-500 dark:focus-visible:outline-amber-300"
            >
              <p className="text-sm font-semibold text-amber-700 dark:text-amber-300">{projectName}</p>
              <h2 className="mt-1 flex items-start justify-between gap-4 text-xl font-semibold text-gray-950 dark:text-gray-100">
                <span>{title}</span>
                <FaArrowRight className="mt-1.5 shrink-0 text-sm text-gray-600 dark:text-gray-300" aria-hidden="true" />
              </h2>
              <p className="mt-2 leading-relaxed text-gray-700 dark:text-gray-300">{metaDescription}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
