import { useCallback, useEffect, useState } from 'react'
import { useTheme } from 'styled-components'

import { SkeletonButton } from '../../skeletons'

export interface TopSidebarLoadingProps {
  quantity: number
}

const range = (count: number) => Array.from({ length: count }, (_, i) => i)

export const TopSidebarLoading = ({ quantity }: TopSidebarLoadingProps) => {
  const [width, setWidth] = useState(95)
  const height = 42
  const theme = useTheme()

  const changeWidth = useCallback(
    (windowWidth: number) => {
      setWidth(windowWidth < theme.breakpoints.mobile.max ? 42 : 95)
    },
    [theme],
  )

  useEffect(() => {
    changeWidth(window.innerWidth)
    const onResize = () => changeWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [changeWidth])

  return (
    <>
      {range(quantity).map((i) => (
        <SkeletonButton key={`loadingButton-${i}`} width={width} height={height} />
      ))}
    </>
  )
}
