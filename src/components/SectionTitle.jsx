export default function SectionTitle({ children, center = false, className = 'mb-10', as: Heading = 'h2' }) {
  return (
    <div className={`${className} ${center ? 'text-center' : ''}`}>
      <Heading className="font-head text-3xl font-bold md:text-4xl">{children}</Heading>
      <span
        aria-hidden="true"
        className={`mt-4 block h-0.5 w-14 bg-brass ${center ? 'mx-auto' : ''}`}
      />
    </div>
  )
}