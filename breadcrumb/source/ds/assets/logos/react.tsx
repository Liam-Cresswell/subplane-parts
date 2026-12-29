function ReactLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-11.5 -11.5 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="0" cy="0" r="2.05" fill="var(--logo-color-react-1)" />
      <g stroke="var(--logo-color-react-1)" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  )
}

export { ReactLogo }
