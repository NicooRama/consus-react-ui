import { css } from 'styled-components'

import type { ConsusTheme } from '../theme.interface'
import type { CommonStyleProps, ContainerStyleProps } from './css.interface'
import { parseMeasure } from './parseMeasure'

type StyledProps<P> = P & { theme: ConsusTheme }
type CommonProps = StyledProps<CommonStyleProps>
type ContainerProps = StyledProps<CommonStyleProps & ContainerStyleProps>

export const rightConditional = ({ right }: CommonProps) =>
  right &&
  css`
    margin-left: auto;
  `

export const centerConditional = ({ center }: CommonProps) =>
  center &&
  css`
    margin: 0 auto;
  `

export const spanGridColumnConditional = ({ spanGridColumn }: CommonProps) =>
  spanGridColumn &&
  css`
    grid-column: 1 / -1;
  `

export const alignConditional = ({ align }: ContainerProps) =>
  align &&
  css`
    align-items: ${align};
  `

export const justifyConditional = ({ justify }: ContainerProps) =>
  justify &&
  css`
    justify-content: ${justify};
  `

export const paddingCss = ({ theme, padding }: CommonProps) =>
  padding != null &&
  css`
    padding: ${parseMeasure(theme, padding)};
  `

export const marginCss = ({ theme, margin }: CommonProps) =>
  margin != null &&
  css`
    margin: ${parseMeasure(theme, margin)};
  `

export const gapCss = ({ theme, gap }: ContainerProps) =>
  gap != null &&
  css`
    gap: ${parseMeasure(theme, gap)};
  `

/** Common spacing/alignment mixin used by typographic and box components. */
export const commonCss =
  (defaults: Partial<CommonStyleProps> = {}) =>
  (props: CommonProps) => {
    const merged = { ...defaults, ...props }
    return css`
      ${paddingCss(merged)}
      ${marginCss(merged)}
      ${rightConditional(merged)}
      ${centerConditional(merged)}
      ${spanGridColumnConditional(merged)}
    `
  }

/** Flex/grid container mixin (gap + alignment). */
export const containerCss =
  (defaults: Partial<ContainerStyleProps> = {}) =>
  (props: ContainerProps) => {
    const merged = { ...defaults, ...props }
    return css`
      ${gapCss(merged)}
      ${alignConditional(merged)}
      ${justifyConditional(merged)}
    `
  }
