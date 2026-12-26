import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function UnreadIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="unread" {...props}>
      <path
        d="M5 13.15L9 17.73L19 6.27"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </IconBase>
  )
}

export { UnreadIcon }
