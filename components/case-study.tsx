import type { CaseStudy, CaseStudyBlock, CaseStudyImage } from '@/lib/types'
import Image from 'next/image'
import Link from 'next/link'
import type { JSX } from 'react'
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import ProjectVideo from './project-video'

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:focus-visible:outline-amber-300'

function CaseStudyNavigation(): JSX.Element {
  const linkClass = `inline-flex items-center gap-2 rounded text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-950 dark:hover:text-white transition ${focusRing}`

  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2">
      <Link href="/case-studies" className={linkClass}>
        <FaArrowLeft size={12} aria-hidden="true" />
        All case studies
      </Link>
      <Link href="/#projects" className={linkClass}>
        <FaArrowLeft size={12} aria-hidden="true" />
        Back to projects
      </Link>
    </div>
  )
}

function CaseStudyFigure({ image, sizes = '(min-width: 752px) 45rem, calc(100vw - 2rem)' }: { image: CaseStudyImage; sizes?: string }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        sizes={sizes}
        className="h-auto w-full rounded-lg border border-black/10 dark:border-gray-700"
      />
      <figcaption className="mt-2 text-sm text-gray-600 dark:text-gray-300">{image.caption}</figcaption>
    </figure>
  )
}

function Block({ block }: { block: CaseStudyBlock }) {
  if (block.kind === 'paragraph') {
    return <p>{block.text}</p>
  }
  if (block.kind === 'list') {
    const List = block.ordered ? 'ol' : 'ul'
    return (
      <List className={`space-y-2 pl-5 ${block.ordered ? 'list-decimal' : 'list-disc'}`}>
        {block.items.map((item, index) => (
          <li key={index}>
            {item.lead && <strong className="font-semibold text-gray-900 dark:text-gray-100">{item.lead}</strong>} {item.text}
          </li>
        ))}
      </List>
    )
  }
  if (block.kind === 'image') {
    return <CaseStudyFigure image={block.image} />
  }
  if (block.kind === 'gallery') {
    return (
      <details className="rounded-lg border border-black/10 p-4 dark:border-gray-700">
        <summary className={`cursor-pointer rounded font-medium text-gray-900 dark:text-gray-100 ${focusRing}`}>
          {block.label}
        </summary>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {block.images.map((image) => (
            <CaseStudyFigure
              key={image.src.src}
              image={image}
              sizes="(min-width: 752px) 21rem, (min-width: 640px) calc(50vw - 2.5rem), calc(100vw - 4rem)"
            />
          ))}
        </div>
      </details>
    )
  }
  if (block.kind === 'credit') {
    return (
      <p className="text-sm">
        <a href={block.href} className={`rounded underline underline-offset-2 ${focusRing}`}>{block.label}</a>
      </p>
    )
  }
  if (block.kind === 'video') {
    return <ProjectVideo src={block.src} poster={block.poster} caption={block.caption} title={block.title} />
  }
  if (block.kind === 'flow') {
    return (
      <ol role="list" aria-label={block.label} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {block.steps.map((step, index) => (
          <li
            key={step.heading}
            className="rounded-lg border border-black/10 bg-gray-100 p-4 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            <span className="mr-2 font-semibold text-amber-700 dark:text-amber-300" aria-hidden="true">
              {index + 1}.
            </span>
            <strong className="font-semibold text-gray-900 dark:text-gray-100">{step.heading}</strong>
            <p className="mt-2">{step.text}</p>
          </li>
        ))}
      </ol>
    )
  }
  return (
    <div className="overflow-x-auto rounded-lg border border-black/5 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
      <table className="w-full text-left text-sm">
        <thead className="dark:bg-gray-800">
          <tr className="border-b border-black/10 dark:border-gray-700">
            {block.columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold text-gray-900 dark:text-gray-100">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map(([label, detail]) => (
            <tr key={label} className="border-b border-black/5 dark:border-gray-700 last:border-0 align-top">
              <th scope="row" className="px-4 py-3 font-semibold text-gray-900 dark:text-gray-100 whitespace-nowrap">
                {label}
              </th>
              <td className="px-4 py-3">{detail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CaseStudyArticle({ caseStudy }: { caseStudy: CaseStudy }): JSX.Element {
  const { title, byline, summary, projectName, links, builtWith, technologiesLabel, stats, cover, video, sections, timeline } = caseStudy

  return (
    <article className="mb-20 w-full max-w-[45rem] leading-relaxed text-gray-700 dark:text-gray-300">
      <CaseStudyNavigation />

      <header className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">Case study · {projectName}</p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight text-gray-950 dark:text-gray-100 sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">{byline}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          {links.map(({ label, href, kind }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white transition ${
                kind === 'github' ? 'bg-gray-800 dark:bg-gray-700 hover:bg-gray-700 dark:hover:bg-gray-600' : 'bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-800'
              } ${focusRing}`}
            >
              {kind === 'github' ? (
                <FaGithub size={16} aria-hidden="true" />
              ) : (
                <FaExternalLinkAlt size={14} aria-hidden="true" />
              )}
              {label}
            </a>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={technologiesLabel ?? 'Built with'}>
          {builtWith.map((item) => (
            <li
              key={item}
              className="rounded-full bg-black/[0.7] dark:bg-gray-800 px-3 py-1 text-[0.6rem] uppercase tracking-wider text-white"
            >
              {item}
            </li>
          ))}
        </ul>
      </header>

      {cover && (
        <div className="mt-8">
          <CaseStudyFigure image={cover} />
        </div>
      )}

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-950 dark:text-gray-100">
          In one paragraph
        </h2>
        <p>{summary}</p>
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col-reverse rounded-lg border border-black/5 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 p-4"
            >
              <dt className="mt-1 text-xs leading-snug text-gray-600 dark:text-gray-300">{label}</dt>
              <dd className="text-2xl font-semibold text-gray-950 dark:text-gray-100">{value}</dd>
            </div>
          ))}
        </dl>
        {video && <ProjectVideo src={video.src} poster={video.poster} caption={video.caption} title={projectName} />}
      </section>

      {sections.map(({ heading, blocks }) => (
        <section key={heading} className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold text-gray-950 dark:text-gray-100">{heading}</h2>
          <div className="space-y-4">
            {blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </div>
        </section>
      ))}

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-950 dark:text-gray-100">Timeline</h2>
        <p>{timeline}</p>
      </section>

      <div className="mt-12">
        <CaseStudyNavigation />
      </div>
    </article>
  )
}
