import type { ReactElement, ReactNode } from 'react'

export interface SkeletonLoaderProps {
  loading: boolean
  skeleton: ReactElement
  children: ReactNode
}

export function SkeletonLoader({ loading, skeleton, children }: SkeletonLoaderProps) {
  return <>{loading ? skeleton : children}</>
}
