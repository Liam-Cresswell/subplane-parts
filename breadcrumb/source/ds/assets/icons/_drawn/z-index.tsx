import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function ZIndexIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="z-index" {...props}>
      <path
        d="M5.5 3H18.5L5.5 21H18.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export { ZIndexIcon }
