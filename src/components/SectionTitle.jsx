export default function SectionTitle({ children, center = false, className = 'mb-10' }) {
  return (
    <div className={`${className} ${center ? 'text-center' : ''}`}>
      <h2 className="font-head text-3xl font-bold md:text-4xl">{children}</h2>
      <span
        aria-hidden="true"
        className={`mt-4 block h-0.5 w-14 bg-brass ${center ? 'mx-auto' : ''}`}
      />
    </div>
  )
}