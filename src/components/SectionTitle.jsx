export default function SectionTitle({ children, className = 'mb-10', color = 'text-harbor', as: Heading = 'h2' }) {
  return (
    <Heading className={`display text-[clamp(3.25rem,7vw,5.75rem)] ${color} ${className}`}>{children}</Heading>
  )
}
