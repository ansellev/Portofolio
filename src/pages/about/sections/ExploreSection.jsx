import Section from '@/components/ui/Section'
import { exploreLinks } from '@/content/explore'
import { useLanguage } from '@/i18n/useLanguage'
import ExploreCard from '@/pages/about/components/ExploreCard'

/** "Kenal lebih jauh": jalan pintas ke CV, halaman Project, dan halaman Pengalaman Organisasi. */
export default function ExploreSection() {
  const { ui } = useLanguage()

  return (
    <Section id="explore" title={ui.sections.explore}>
      <ul className="grid gap-5 lg:grid-cols-3">
        {exploreLinks.map((item, index) => (
          <ExploreCard key={item.key} item={item} index={index} />
        ))}
      </ul>
    </Section>
  )
}
