interface Props {
  label?: string
  image?: string
  alt?: string
  className?: string
  style?: React.CSSProperties
}

/** A phone-shaped frame. Shows a screenshot if you give it one, otherwise a labeled placeholder. */
export default function Phone({ label = 'app screenshot', image, alt = '', className = '', style }: Props) {
  return (
    <div className={`phone ${className}`} style={style}>
      <div className="screen">
        {image ? <img src={image} alt={alt} loading="lazy" /> : <span>{label}</span>}
      </div>
    </div>
  )
}
