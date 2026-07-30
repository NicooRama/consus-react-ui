import { describe, expect, it } from 'vitest'

import { consusTheme } from './theme.default'
import type { FieldControlSize } from './theme.interface'

const SIZES: FieldControlSize[] = ['sm', 'md', 'lg']

/**
 * The outer height of a field control is `fieldContentHeight + 2×paddingY + 2px`
 * (1px border per side on the content-box Input/Select, absorbed into the
 * border-box Button). It therefore depends only on `paddingY`, so an Input and a
 * same-size Button line up in height exactly when their `paddingY` agrees.
 */
const outerHeight = (paddingY: number) => consusTheme.fieldContentHeight + paddingY * 2 + 2

describe('field control sizing tokens', () => {
  it.each(SIZES)('input and button share the same paddingY at size "%s"', (size) => {
    expect(consusTheme.input.sizes[size].paddingY).toBe(consusTheme.button.sizes[size].paddingY)
  })

  it.each(SIZES)('input and button resolve to the same outer height at size "%s"', (size) => {
    const inputHeight = outerHeight(consusTheme.input.sizes[size].paddingY)
    const buttonHeight = outerHeight(consusTheme.button.sizes[size].paddingY)
    expect(inputHeight).toBe(buttonHeight)
  })

  it('keeps the documented heights (sm 34, md 42, lg 50)', () => {
    expect(SIZES.map((size) => outerHeight(consusTheme.input.sizes[size].paddingY))).toEqual([34, 42, 50])
  })
})
