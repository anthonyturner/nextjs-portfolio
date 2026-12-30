'use client'

import type { Project as ProjectProps } from '@/lib/types'
import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useState, type JSX } from 'react'
import { FaBookOpen, FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import ImageLightbox from './image-lightbox'
import ProjectVideo from './project-video'
import ReadmeSummary from './readme-summary'

const previewLength = 180
const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:focus-visible:outline-amber-300'
const summaryClass = `w-fit cursor-pointer rounded font-medium text-gray-800 dark:text-gray-100 hover:text-gray-950 dark:hover:text-white ${focusRing}`
const actionClass = `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-white transition-colors ${focusRing}`

function getDescriptionPreview(description: string): string {
  if (description.length <= previewLength) return description

  const excerpt = description.slice(0, previewLength + 1)
  const wordBoundary = excerpt.search(/\s+\S*$/u)
  const end = wordBoundary > 0 ? wordBoundary : previewLength
  return `${description.slice(0, end)}…`
}

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  thumbnailUrl,
  imageAlt,
  github,
  website,
  videoUrl,
  videoPosterUrl,
  videoCaption,
  readmeSummary,
  readmeUrl,
  caseStudyUrl,
}: ProjectProps): JSX.Element {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const preview = getDescriptionPreview(description)
  const fullSizeImage = imageUrl ?? thumbnailUrl

  return (
    <>
      <motion.article
        initial={false}
        whileInView={shouldReduceMotion ? undefined : { y: [8, 0] }}
        viewport={{ once: true }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
        className="h-full rounded-lg border border-black/10 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 p-4 wrap-anywhere sm:p-6"
      >
        <h3 className="text-xl leading-snug font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">{preview}</p>
        {preview !== description && (
          <details className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
            <summary className={summaryClass}>Project details</summary>
            <p className="mt-2">{description}</p>
          </details>
        )}
        {(caseStudyUrl || github || website) && (
          <div className="mt-4 flex flex-wrap gap-2">
            {caseStudyUrl && (
              <Link
                href={caseStudyUrl}
                className={`${actionClass} bg-amber-700 hover:bg-amber-800`}
                aria-label={`Read the ${title} case study`}
              >
                <FaBookOpen size={15} aria-hidden="true" />
                Case study
              </Link>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className={`${actionClass} bg-gray-800 dark:bg-gray-700 hover:bg-gray-700 dark:hover:bg-gray-600`}
                aria-label={`View ${title} on GitHub`}
              >
                <FaGithub size={16} aria-hidden="true" />
                GitHub
              </a>
            )}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className={`${actionClass} bg-blue-700 hover:bg-blue-800`}
                aria-label={`Visit website for ${title}`}
              >
                <FaExternalLinkAlt size={14} aria-hidden="true" />
                Website
              </a>
            )}
          </div>
        )}
        {thumbnailUrl && (
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            aria-label={imageAlt ? `Enlarge image: ${imageAlt}` : `Enlarge screenshot of ${title}`}
            className={`relative mt-4 block aspect-video w-full cursor-zoom-in overflow-hidden rounded-lg border border-black/10 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-500 dark:hover:border-gray-500 ${focusRing}`}
          >
            <Image
              src={thumbnailUrl}
              alt=""
              fill
              sizes="(min-width: 880px) 22rem, (min-width: 768px) 44vw, 90vw"
              unoptimized={typeof thumbnailUrl === 'string' && thumbnailUrl.startsWith('http')}
              quality={95}
              className="object-contain"
            />
          </button>
        )}
        {videoUrl && (
          <details
            className="mt-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
            onToggle={({ currentTarget }) => {
              if (!currentTarget.open) currentTarget.querySelector('video')?.pause()
            }}
          >
            <summary className={summaryClass}>Watch demo</summary>
            <ProjectVideo src={videoUrl} title={title} poster={videoPosterUrl} caption={videoCaption} />
          </details>
        )}
        {readmeSummary && <ReadmeSummary blocks={readmeSummary} url={readmeUrl} />}
        {tags.length > 0 && (
          <ul role="list" aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <li key={index} className="max-w-full rounded-full bg-gray-200 dark:bg-gray-800 px-3 py-1 text-xs text-gray-800 dark:text-gray-100">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </motion.article>
      {fullSizeImage && (
        <ImageLightbox
          isOpen={isLightboxOpen}
          imageUrl={typeof fullSizeImage === 'string' ? fullSizeImage : fullSizeImage.src}
          title={title}
          imageAlt={imageAlt}
          onClose={() => setIsLightboxOpen(false)}
        />
      )}
    </>
  )
}
