import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function SplineIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="spline" {...props}>
      <path
        d="M5.5 16C5.5 10.20101 10.20101 5.5 16 5.5"
        stroke="currentColor"
        strokeLinecap="round"
      />
      <circle cx="18.5" cy="5.5" r="2.5" stroke="currentColor" />
      <circle cx="5.5" cy="18.5" r="2.5" stroke="currentColor" />
    </IconBase>
  )
}

export { SplineIcon }
