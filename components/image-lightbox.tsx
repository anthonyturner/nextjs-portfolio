'use client'

import Image from 'next/image'
import { useEffect, useRef, type JSX } from 'react'

interface ImageLightboxProps {
  isOpen: boolean
  imageUrl: string
  title: string
  imageAlt?: string
  onClose: () => void
}

export default function ImageLightbox({
  isOpen,
  imageUrl,
  title,
  imageAlt,
  onClose,
}: ImageLightboxProps): JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-4 text-white open:flex open:items-center open:justify-center backdrop:bg-black/80"
    >
      {isOpen && (
        <div className="flex max-h-full w-full max-w-4xl flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="self-end rounded-lg bg-white dark:bg-gray-800 px-3 py-2 text-sm font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white dark:focus-visible:outline-amber-300"
          >
            Close lightbox
          </button>
          <div className="relative h-[75dvh] min-h-20 w-full shrink">
            <Image
              src={imageUrl}
              alt={imageAlt ?? title}
              quality={95}
              priority
              fill
              unoptimized={imageUrl.startsWith('http')}
              sizes="(max-width: 1024px) 90vw, 80vw"
              className="rounded-lg object-contain"
            />
          </div>
          <p className="text-center text-sm wrap-anywhere">{title}</p>
        </div>
      )}
    </dialog>
  )
}
