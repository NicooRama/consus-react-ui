import type { ComponentPropsWithoutRef } from 'react'

export type PlaceholderImageProps = ComponentPropsWithoutRef<'svg'>

export const PlaceholderImage = (props: PlaceholderImageProps) => {
  return (
    <svg
      width="256"
      height="256"
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      stroke="#555"
      strokeWidth={12}
      {...props}
    >
      <rect x="12" y="12" width="232" height="232" rx="16" ry="16" fill="none" />
      <circle cx="72" cy="72" r="20" />
      <polyline points="12,220 100,132 156,188 244,100" fill="none" />
    </svg>
  )
}
