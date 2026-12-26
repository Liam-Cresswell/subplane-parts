import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function IndeterminateIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="indeterminate" {...props}>
      <path d="M17.25 12L6.75 12" stroke="currentColor" strokeLinecap="round" />
    </IconBase>
  )
}

export { IndeterminateIcon }
