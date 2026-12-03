import { ArrowRight, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '@/components/ui/Button'
import CardTint from '@/components/ui/CardTint'
import GlassPanel from '@/components/ui/GlassPanel'
import { CV_FILE } from '@/config/site'
import { useLanguage } from '@/i18n/useLanguage'
import { tintColor } from '@/lib/cardTint'
import { useTheme } from '@/theme/useTheme'

/**
 * Satu kartu ajakan di "Kenal lebih jauh": teks di atas, tombol di dasar kartu.
 * Tombolnya mengunduh CV (`kind: 'download'`) atau membuka halaman lain (`kind: 'page'`).
 */
export default function ExploreCard({ item, index }) {
  const { localize } = useLanguage()
  const { theme } = useTheme()
  const label = localize(item.label)

  return (
    <GlassPanel as="li" delay={index * 120} className="flex flex-col p-7 sm:p-8">
      <CardTint color={tintColor({ h: item.hue, s: 0.7 }, theme)} />
      <p className="text-xl font-bold leading-snug sm:text-2xl">{localize(item.description)}</p>
      <div className="mt-auto pt-8">
        {item.kind === 'download' ? (
          <Button
            href={CV_FILE.href}
            download={CV_FILE.downloadName}
            icon={Download}
            className="whitespace-nowrap"
          >
            {label}
          </Button>
        ) : (
          <Button as={Link} to={item.to} icon={ArrowRight} className="whitespace-nowrap">
            {label}
          </Button>
        )}
      </div>
    </GlassPanel>
  )
}
