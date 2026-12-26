import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function PilcrowIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="pilcrow" {...props}>
      <path
        d="M20 3H9.5C7.0146 3 5 5.0146 5 7.5C5 9.9854 7.0146 12 9.5 12H13"
        stroke="currentColor"
        strokeLinecap="round"
      />
      <path d="M13 3V21" stroke="currentColor" strokeLinecap="round" />
      <path d="M17.5 3V21" stroke="currentColor" strokeLinecap="round" />
    </IconBase>
  )
}

export { PilcrowIcon }
