import styled, { css } from 'styled-components'

import type { ConsusTheme } from '../../../styles/theme.interface'
import type { CommonStyleProps } from '../../../styles/css/css.interface'
import { commonCss } from '../../../styles/css/common.css'
import { mobileMediaQuery } from '../../../styles/common'

interface StyleProps extends CommonStyleProps {
  width?: string
  center?: boolean
}

export interface NormalContainerProps extends StyleProps {
  /** Style overrides applied at mobile breakpoints. */
  mobile?: StyleProps
}

const desktopDefaults: StyleProps = {
  center: false,
  width: 'fit-content',
}

const buildCss = (props: StyleProps & { theme: ConsusTheme }) => {
  const merged = { ...desktopDefaults, ...props }
  return css`
    width: ${merged.width};
    ${commonCss()(merged)};
  `
}

/** Props that only drive styling and must never reach the DOM node. */
const STYLE_PROPS = new Set<string>([
  'width',
  'center',
  'padding',
  'margin',
  'spanGridColumn',
  'right',
  'mobile',
])

export const NormalContainer = styled('div').withConfig({
  shouldForwardProp: (prop) => !STYLE_PROPS.has(prop),
})<NormalContainerProps>`
  ${(props) => buildCss(props)};

  ${(props) => css`
    ${mobileMediaQuery} {
      ${buildCss({ ...props, ...props.mobile })}
    }
  `}
`
