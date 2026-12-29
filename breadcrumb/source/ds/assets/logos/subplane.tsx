import { useId } from 'react'

function Subplane({ className }: { className?: string }) {
  const gradientId = useId()
  return (
    <svg
      viewBox="0 0 259 286"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="67.5314"
          y1="0"
          x2="188.764"
          y2="278.893"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--logo-color-subplane-1)" />
          <stop offset="0.628592" stopColor="var(--logo-color-subplane-2)" />
          <stop offset="1" stopColor="var(--logo-color-subplane-3)" />
        </linearGradient>
      </defs>
      <path
        d="M50.0243 91.4532V158.673C33.1621 152.175 0.414028 131.117 4.32073 91.4532L4.69504 88.9169C7.36342 70.8357 18.0663 55.0149 33.708 46.0301L100.503 7.6627C118.266 -2.54073 139.975 -2.55509 157.751 7.62486L225.273 46.2925C243.636 56.8081 255 76.5893 255 98.0379V120.038L129.448 45.5706L50.0243 91.4532Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M208.975 186.547V119.326C225.837 125.826 258.585 146.883 254.679 186.547L254.305 189.084C251.636 207.164 240.933 222.985 225.291 231.97L158.497 270.338C140.733 280.541 119.025 280.555 101.248 270.375L33.7262 231.708C15.3636 221.191 4 201.41 4 179.962V157.963L129.552 232.429L208.975 186.547Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M186.161 173.413V106.166L140.13 132.272L140.368 200.311L186.161 173.413Z"
        fill={`url(#${gradientId})`}
      />
      <path
        d="M128.468 71.6839L83.3141 99.7099L140.13 132.272L186.161 106.166L128.468 71.6839Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  )
}

export { Subplane }
