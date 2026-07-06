import { type ComponentPropsWithoutRef } from 'react'
import styled, { css } from 'styled-components'

import type { CommonStyleProps, ContainerStyleProps } from '../../styles/css/css.interface'
import { commonCss, containerCss } from '../../styles/css/common.css'
import { swiperScrollBar } from '../../styles/css.utils'

export interface OptionsSliderContainerProps
  extends ComponentPropsWithoutRef<'div'>,
    CommonStyleProps,
    ContainerStyleProps {
  /** Flex direction. Defaults to `row`. */
  direction?: string
  /** Flex wrap. Defaults to `nowrap`. */
  wrap?: string
  /** `flex-grow` value. */
  grow?: number
  /** Applies the horizontal swiper scrollbar treatment. */
  withScroll?: boolean
}

/** Styling-only props that must never reach the DOM. */
const STYLE_PROPS = new Set<string>([
  'withScroll',
  'direction',
  'wrap',
  'grow',
  'gap',
  'align',
  'justify',
  'padding',
  'margin',
  'spanGridColumn',
  'right',
  'center',
])

export const OptionsSliderContainer = styled('div').withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<OptionsSliderContainerProps>`
  display: flex;
  flex-direction: ${({ direction = 'row' }) => direction};
  flex-wrap: ${({ wrap = 'nowrap' }) => wrap};
  ${({ grow }) =>
    grow != null &&
    css`
      flex-grow: ${grow};
    `}
  ${commonCss()}
  ${containerCss({ gap: 'sm' })}
  ${({ theme, withScroll }) =>
    withScroll &&
    css`
      ${swiperScrollBar(theme)};
    `}
`
