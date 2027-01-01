import { useLang } from '../i18n/useLang'

// Φωτογραφία από το src/data/day.js
export default function Photo({ photo, ...props }) {
  const { pick } = useLang()
  return (
    <img src={photo.src} srcSet={photo.srcSet} sizes={photo.sizes} alt={pick(photo.alt)} loading="lazy" {...props} />
  )
}
