import { ImageIcon } from 'lucide-react'
import type { Photo } from './content'

interface Props {
  photo: Photo
  className?: string // use this to set the shape, for example "aspect-[4/3]"
}

// Shows a real photo when photo.src is set, and a clear placeholder until then.
export default function PhotoSlot({ photo, className = 'aspect-[4/3]' }: Props) {
  return (
    <figure className="m-0">
      <div className={`overflow-hidden rounded-2xl bg-stone-200 ${className}`}>
        {photo.src ? (
          <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div
            role="img"
            aria-label={`Placeholder for a photo: ${photo.caption}`}
            className="flex h-full w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-stone-400 p-4 text-center text-stone-700"
          >
            <ImageIcon size={32} aria-hidden="true" />
            <span className="text-sm font-semibold">Photo coming soon</span>
          </div>
        )}
      </div>
      <figcaption className="mt-2 text-sm text-stone-600">{photo.caption}</figcaption>
    </figure>
  )
}
