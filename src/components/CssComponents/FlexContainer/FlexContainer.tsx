import { type CSSProperties } from 'react'
import styled, { css } from 'styled-components'

import type { ConsusTheme } from '../../../styles/theme.interface'
import type { CommonStyleProps, ContainerStyleProps } from '../../../styles/css/css.interface'
import { commonCss, containerCss } from '../../../styles/css/common.css'
import { mobileMediaQuery } from '../../../styles/common'

interface StyleProps extends CommonStyleProps, ContainerStyleProps {
  direction?: CSSProperties['flexDirection']
  wrap?: CSSProperties['flexWrap']
  grow?: number
  shrink?: number
}

export interface FlexContainerProps extends StyleProps {
  /** Style overrides applied at mobile breakpoints. */
  mobile?: StyleProps
}

const desktopDefaults: StyleProps = {
  direction: 'row',
  gap: 'sm',
  spanGridColumn: false,
  wrap: 'nowrap',
}

const growConditional = ({ grow }: StyleProps) =>
  grow &&
  css`
    flex-grow: ${grow};
  `

const shrinkConditional = ({ shrink }: StyleProps) =>
  shrink &&
  css`
    flex-shrink: ${shrink};
  `

const buildCss = (props: StyleProps & { theme: ConsusTheme }) => {
  const merged = { ...desktopDefaults, ...props }
  return css`
    ${commonCss()(merged)};
    ${containerCss()(merged)};
    flex-direction: ${merged.direction};
    flex-wrap: ${merged.wrap};
    ${growConditional(merged)};
    ${shrinkConditional(merged)};
  `
}

/** Props that only drive styling and must never reach the DOM node. */
const STYLE_PROPS = new Set<string>([
  'direction',
  'wrap',
  'grow',
  'shrink',
  'gap',
  'align',
  'justify',
  'padding',
  'margin',
  'spanGridColumn',
  'right',
  'center',
  'mobile',
])

export const FlexContainer = styled('div').withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<FlexContainerProps>`
  display: flex;
  ${(props) => buildCss(props)};

  ${(props) => css`
    ${mobileMediaQuery} {
      ${buildCss({ ...props, ...props.mobile })}
    }
  `}
`
