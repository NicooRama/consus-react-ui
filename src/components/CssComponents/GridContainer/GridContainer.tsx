import styled, { css } from 'styled-components'

import type { ConsusTheme } from '../../../styles/theme.interface'
import type { CommonStyleProps, ContainerStyleProps } from '../../../styles/css/css.interface'
import { commonCss, containerCss } from '../../../styles/css/common.css'
import { makeGridLines } from '../../../styles/css/css.utils'
import { parseMeasure } from '../../../styles/css/parseMeasure'
import { mobileMediaQuery } from '../../../styles/common'

interface StyleProps extends CommonStyleProps, ContainerStyleProps {
  columns?: number | string
  rows?: number | string
  rowGap?: number | string
  columnGap?: number | string
}

export interface GridContainerProps extends StyleProps {
  /** Style overrides applied at mobile breakpoints. */
  mobile?: StyleProps
}

const desktopDefaults: StyleProps = {
  gap: 'sm',
  columns: 1,
  rows: 'auto',
}

const buildCss = (props: StyleProps & { theme: ConsusTheme }) => {
  const merged = { ...desktopDefaults, ...props }
  return css`
    ${commonCss()(merged)};
    ${containerCss()(merged)};
    grid-template-columns: ${makeGridLines(merged.columns ?? '')};
    grid-template-rows: ${makeGridLines(merged.rows ?? '')};
    ${merged.rowGap != null &&
    css`
      row-gap: ${parseMeasure(merged.theme, merged.rowGap)};
    `}
    ${merged.columnGap != null &&
    css`
      column-gap: ${parseMeasure(merged.theme, merged.columnGap)};
    `}
  `
}

/** Props that only drive styling and must never reach the DOM node. */
const STYLE_PROPS = new Set<string>([
  'columns',
  'rows',
  'rowGap',
  'columnGap',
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

export const GridContainer = styled('div').withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<GridContainerProps>`
  display: grid;

  ${(props) => buildCss(props)};

  ${(props) => css`
    ${mobileMediaQuery} {
      ${buildCss({ ...props, ...props.mobile })}
    }
  `}
`
