import { useState } from 'react'
import { UserRound } from 'lucide-react'
import { getLocalImageUrl } from '../utils/profileLinks'

type StudentPortraitProps = {
  portrait?: string
  alt: string
  eager?: boolean
}

export default function StudentPortrait({ portrait, alt, eager = false }: StudentPortraitProps) {
  const [failed, setFailed] = useState(false)
  const source = getLocalImageUrl(portrait)

  if (!source || failed) {
    return (
      <div className="student-portrait-fallback" aria-hidden="true">
        <UserRound size={34} strokeWidth={1.25} />
      </div>
    )
  }

  return (
    <img
      className="student-portrait-image"
      src={source}
      alt={alt}
      width="720"
      height="540"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
    />
  )
}
