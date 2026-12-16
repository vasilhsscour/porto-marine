import { useLang } from '../i18n/useLang'

export default function Video() {
  const { t } = useLang()

  return (
    <section id="video" className="mx-auto max-w-4xl px-5 py-20 md:py-28">
      <h2 className="mb-8 text-center font-head text-3xl font-bold md:text-4xl">
        {t('video.title')}
      </h2>
      <video
        controls
        playsInline
        preload="metadata"
        poster="/images/video-poster.jpg"
        className="aspect-video w-full rounded-2xl bg-harbor"
      >
        <source src="/video/porto-marine.mp4" type="video/mp4" />
        {t('video.fallback')}
      </video>
    </section>
  )
}
