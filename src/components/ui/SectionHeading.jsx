import Station from './Station.jsx'

// Headings are always left-aligned so the trunk-rail station sits at the container edge.
export default function SectionHeading({ id, eyebrow, title, description, className = '' }) {
  return (
    <div className={`relative max-w-3xl ${className}`}>
      <Station />
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="lead mt-5">{description}</p>}
    </div>
  )
}
