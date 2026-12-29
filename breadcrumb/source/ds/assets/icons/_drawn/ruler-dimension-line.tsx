import IconBase from '@solar-icons/react/lib/IconBase'
import type { IconProps } from '@solar-icons/react/lib/types'

function RulerDimensionLineIcon({ ref, ...props }: IconProps) {
  return (
    <IconBase ref={ref} iconName="ruler-dimension-line" {...props}>
      <path d="M2 6H22" stroke="currentColor" strokeLinecap="round" />
      <path d="M2 4V8" stroke="currentColor" strokeLinecap="round" />
      <path d="M22 4V8" stroke="currentColor" strokeLinecap="round" />
      <path
        d="M18 11C19.88562 11 20.82843 11 21.41421 11.58579C22 12.17157 22 13.11438 22 15L22 16C22 17.88562 22 18.82843 21.41421 19.41421C20.82843 20 19.88562 20 18 20L6 20C4.11438 20 3.17157 20 2.58579 19.41421C2 18.82843 2 17.88562 2 16L2 15C2 13.11438 2 12.17157 2.58579 11.58579C3.17157 11 4.11438 11 6 11Z"
        stroke="currentColor"
      />
      <path d="M6 11V14.5" stroke="currentColor" strokeLinecap="round" />
      <path d="M10 11V14.5" stroke="currentColor" strokeLinecap="round" />
      <path d="M14 11V14.5" stroke="currentColor" strokeLinecap="round" />
      <path d="M18 11V14.5" stroke="currentColor" strokeLinecap="round" />
    </IconBase>
  )
}

export { RulerDimensionLineIcon }
