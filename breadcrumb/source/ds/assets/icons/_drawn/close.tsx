import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function CloseIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="close" {...props}>
      <path
        d="M18.5 5.5L5.5 18.5"
        stroke="currentColor"
        strokeLinecap="round"
      />
      <path
        d="M18.5 18.5L5.5 5.5"
        stroke="currentColor"
        strokeLinecap="round"
      />
    </IconBase>
  )
}

export { CloseIcon }
