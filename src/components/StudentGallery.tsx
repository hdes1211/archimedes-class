import { useState } from 'react'
import type { StudentGallery as StudentGalleryPhotos } from '../data/students'
import { getLocalImageUrl } from '../utils/profileLinks'

type StudentGalleryProps = {
  photos?: StudentGalleryPhotos
  heading: string
  photoAlt: (index: number) => string
}

export default function StudentGallery({ photos, heading, photoAlt }: StudentGalleryProps) {
  const [failedPhotos, setFailedPhotos] = useState<number[]>([])
  const availablePhotos = (photos ?? []).slice(0, 4).flatMap((photo, index) => {
    const src = getLocalImageUrl(typeof photo === 'string' ? photo : photo.src)
    const alt = typeof photo === 'string' ? photoAlt(index + 1) : photo.alt
    return src && !failedPhotos.includes(index) ? [{ src, alt, index }] : []
  })

  if (!availablePhotos.length) return null

  return (
    <section className="student-profile-gallery" aria-labelledby="student-gallery-heading">
      <h2 id="student-gallery-heading">{heading}</h2>
      <ul className="student-gallery-grid">
        {availablePhotos.map((photo) => (
          <li key={`${photo.index}-${photo.src}`}>
            <img
              src={photo.src}
              alt={photo.alt}
              width="720"
              height="720"
              loading="lazy"
              onError={() => setFailedPhotos((current) => [...current, photo.index])}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
