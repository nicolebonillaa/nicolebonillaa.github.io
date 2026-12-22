interface Props {
  size?: number
  color?: string
  className?: string
  style?: React.CSSProperties
}

/** Small four-point star used as decoration. */
export default function Sparkle({ size = 32, color = 'var(--sage)', className = '', style }: Props) {
  return (
    <svg
      className={`sparkle ${className}`}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 0 C12.8 7 17 11.2 24 12 C17 12.8 12.8 17 12 24 C11.2 17 7 12.8 0 12 C7 11.2 11.2 7 12 0Z"
        fill={color}
      />
    </svg>
  )
}
