import { useCallback, useEffect, useState } from 'react'

import { SkeletonButton } from '../../skeletons'

export interface TopSidebarLoadingProps {
  quantity: number
}

const MOBILE_MAX = 768

const range = (count: number) => Array.from({ length: count }, (_, i) => i)

export const TopSidebarLoading = ({ quantity }: TopSidebarLoadingProps) => {
  const [width, setWidth] = useState(95)
  const height = 42

  // El breakpoint es una constante del sistema (768px, el mismo que usa
  // ); ya no hace falta leerlo de un contexto de React.
  const changeWidth = useCallback((windowWidth: number) => {
    setWidth(windowWidth < MOBILE_MAX ? 42 : 95)
  }, [])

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
