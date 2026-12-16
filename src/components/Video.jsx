import { useLang } from '../i18n/useLang'
import SectionTitle from './SectionTitle'

export default function Video() {
  const { t } = useLang()

  return (
    <section id="video" className="mx-auto max-w-4xl px-5 py-20 md:py-28">
      <SectionTitle center>{t('video.title')}</SectionTitle>
      <video
        controls
        playsInline
        preload="metadata"
        poster="/images/video-poster.jpg"
        className="aspect-video w-full rounded-2xl bg-harbor shadow-xl"
      >
        <source src="/video/porto-marine.mp4" type="video/mp4" />
        {t('video.fallback')}
      </video>
    </section>
  )
}