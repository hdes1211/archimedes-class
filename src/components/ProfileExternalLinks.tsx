import { ExternalLink, Gamepad2, Instagram, MessageCircle, Music2, type LucideIcon } from 'lucide-react'
import type { StudentSocials } from '../data/students'
import {
  getDiscordUrl,
  getInstagramUrl,
  getSpotifyUrl,
  getTikTokUrl,
  getWhatsAppUrl,
} from '../utils/profileLinks'

type ProfileLinkLabels = {
  heading: string
  spotify: string
  instagram: string
  tiktok: string
  discord: string
  whatsapp: string
  opensNewTab: string
}

type ProfileExternalLinksProps = {
  spotifyUrl?: string
  socials?: StudentSocials
  labels: ProfileLinkLabels
}

type LinkItem = {
  key: keyof Omit<ProfileLinkLabels, 'heading' | 'opensNewTab'>
  href: string
  icon: LucideIcon
}

export default function ProfileExternalLinks({ spotifyUrl, socials, labels }: ProfileExternalLinksProps) {
  const links: LinkItem[] = []
  const spotify = getSpotifyUrl(spotifyUrl)
  const instagram = getInstagramUrl(socials?.instagram)
  const tiktok = getTikTokUrl(socials?.tiktok)
  const discord = getDiscordUrl(socials?.discord)
  const whatsapp = getWhatsAppUrl(socials?.whatsapp)

  if (spotify) links.push({ key: 'spotify', href: spotify, icon: Music2 })
  if (instagram) links.push({ key: 'instagram', href: instagram, icon: Instagram })
  if (tiktok) links.push({ key: 'tiktok', href: tiktok, icon: Music2 })
  if (discord) links.push({ key: 'discord', href: discord, icon: Gamepad2 })
  if (whatsapp) links.push({ key: 'whatsapp', href: whatsapp, icon: MessageCircle })

  if (!links.length) return null

  return (
    <nav className="profile-external-links" aria-label={labels.heading}>
      <ul>
        {links.map(({ key, href, icon: Icon }) => (
          <li key={key}>
            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${labels[key]} (${labels.opensNewTab})`}>
              <Icon size={16} aria-hidden="true" />
              <span>{labels[key]}</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
