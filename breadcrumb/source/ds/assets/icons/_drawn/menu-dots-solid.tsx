import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function MenuDotsSolidIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="menu-dots-solid" {...props}>
      <circle cx="5" cy="12" r="2" fill="currentColor" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <circle cx="19" cy="12" r="2" fill="currentColor" />
    </IconBase>
  )
}

export { MenuDotsSolidIcon }
