import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function LineStyleIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="line-style" {...props}>
      <path d="M4 6H6" stroke="currentColor" strokeLinecap="round" />
      <path d="M11 6H13" stroke="currentColor" strokeLinecap="round" />
      <path d="M18 6H20" stroke="currentColor" strokeLinecap="round" />
      <path d="M4 12H10" stroke="currentColor" strokeLinecap="round" />
      <path d="M14 12H20" stroke="currentColor" strokeLinecap="round" />
      <path d="M4 18H20" stroke="currentColor" strokeLinecap="round" />
    </IconBase>
  )
}

export { LineStyleIcon }
