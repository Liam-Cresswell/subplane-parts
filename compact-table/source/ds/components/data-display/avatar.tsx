/**
 * Avatar
 * A photo or initials standing for a person or an account.
 *
 * Level: component
 *
 * When to use:
 * - Use when showing who a person or an account is, by photo or initials
 *
 * When not to use:
 * - Do not use for showing a tool, a service or a brand by its logo. Use Icon.
 * - Do not use for opening a person's account menu from their photo and name. Use ButtonAccount.
 */

import * as React from 'react'

import { Tooltip } from '@/components/data-display/tooltip'
import { cn } from '@/lib/utils'

const sizeClasses = {
  sm: { box: 'size-6', letters: 'text-label-sm', square: 'rounded-sm' },
  md: { box: 'size-8', letters: 'text-label-md', square: 'rounded-md' },
  lg: { box: 'size-10', letters: 'text-label-lg', square: 'rounded-md' },
  xl: { box: 'size-12', letters: 'text-label-lg', square: 'rounded-lg' },
}

type AvatarProps = {
  /** The person's or account's name, which a screen reader reads and the
   *  Tooltip shows. Leave it out where the name is written beside the
   *  avatar, and Avatar is hidden from assistive tech. */
  label?: string
  /** The letters the avatar shows, two at most: always in the initials
   *  version, and in the image version until the photo loads, and if it
   *  fails. */
  initials: string
  /** How big the avatar is. */
  size?: keyof typeof sizeClasses
  /** A circle, or a square whose corners step with the size. */
  shape?: 'round' | 'square'
} & (
  | {
      /** The person's initials, or their photo. */
      type?: 'initials'
      src?: never
    }
  | {
      type: 'image'
      /** The photo's address. */
      src: string
    }
)

/* React Aria has no image-status part. One loader per address, shared by
 * every avatar showing it, so a photo the browser already holds shows on
 * the first render of a remount rather than flashing the initials first. */
type ImageStore = { loaded: boolean; listeners: Set<() => void> }
const imageStores = new Map<string, ImageStore>()

function imageStore(src: string) {
  let store = imageStores.get(src)
  if (!store) {
    const image = new window.Image()
    const created: ImageStore = { loaded: false, listeners: new Set() }
    image.addEventListener('load', () => {
      created.loaded = image.naturalWidth > 0
      created.listeners.forEach((notify) => notify())
    })
    image.src = src
    if (image.complete) created.loaded = image.naturalWidth > 0
    imageStores.set(src, created)
    store = created
  }
  return store
}

function useImageLoaded(src: string | undefined): boolean {
  return React.useSyncExternalStore(
    React.useCallback(
      (notify: () => void) => {
        if (!src) return () => {}
        const { listeners } = imageStore(src)
        listeners.add(notify)
        return () => {
          listeners.delete(notify)
        }
      },
      [src],
    ),
    () => (src ? imageStore(src).loaded : false),
    () => false,
  )
}

function Avatar({
  type = 'initials',
  label,
  src,
  initials,
  size = 'md',
  shape = 'round',
}: AvatarProps) {
  const loaded = useImageLoaded(src)
  const { box, letters, square } = sizeClasses[size]
  const mark = (
    <span
      data-slot="avatar"
      data-type={type}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        'flex shrink-0 overflow-hidden',
        box,
        shape === 'square' ? square : 'rounded-full',
      )}
    >
      {loaded ? (
        /* The root names the person, or is hidden beside a written name, so
         * the photo takes no name of its own. */
        <img
          src={src}
          alt=""
          className="aspect-square size-full object-cover"
        />
      ) : (
        <span
          className={cn(
            'bg-tertiary text-primary flex size-full items-center justify-center',
            letters,
          )}
        >
          {initials}
        </span>
      )}
    </span>
  )
  return label ? <Tooltip label={label}>{mark}</Tooltip> : mark
}

export { Avatar, type AvatarProps }
