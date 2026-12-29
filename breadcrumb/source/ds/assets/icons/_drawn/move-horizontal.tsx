import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function MoveHorizontalIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="move-horizontal" {...props}>
      <path
        d="M4 12H20M7.5 8.5L4 12L7.5 15.5M16.5 8.5L20 12L16.5 15.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export { MoveHorizontalIcon }
