import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const boxCss = readFileSync(join(here, 'box.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')

/**
 * Guardia contra el bug de shorthand + longhand con `var()` sin definir.
 *
 * ─── Qué pasó ────────────────────────────────────────────────────────────────
 * `box.css` declaraba `gap: var(--cx-gap)` y, más abajo,
 * `row-gap: var(--cx-row-gap)`. Un `FlexContainer` no tiene prop `rowGap`, así
 * que `--cx-row-gap` nunca se definía.
 *
 * Y ahí está la trampa: una `var()` sin valor NO hace que la declaración se
 * ignore. La vuelve *inválida en tiempo de cómputo*, y la propiedad cae a su
 * valor inicial — `row-gap: normal`. O sea, el longhand borraba el `gap` que el
 * shorthand acababa de aplicar. Lo mismo con `margin` / `margin-left`.
 *
 * No lo detecta ni `tsc` ni un test de render: el CSS es válido y jsdom no
 * calcula la cascada. Por eso se verifica sobre el texto de la hoja.
 */
describe('box.css', () => {
  /** Longhands que, si aparecen sueltos, pisan a su shorthand. */
  const RISKY: Array<[longhand: string, shorthand: string]> = [
    ['row-gap', 'gap'],
    ['column-gap', 'gap'],
    ['margin-left', 'margin'],
    ['margin-right', 'margin'],
    ['margin-top', 'margin'],
    ['margin-bottom', 'margin'],
    ['padding-left', 'padding'],
    ['padding-top', 'padding'],
  ]

  it.each(RISKY)('%s no pisa a %s cuando su variable no está definida', (longhand, shorthand) => {
    const declarations = [...boxCss.matchAll(new RegExp(`^\\s*${longhand}:\\s*([^;]+);`, 'gm'))]

    for (const [, value] of declarations) {
      // Válido solo si encadena un fallback al shorthand o a un literal.
      const hasFallback = /var\(--[\w-]+,\s*.+\)/.test(value ?? '')
      expect(
        hasFallback,
        `\`${longhand}: ${value}\` sin fallback. Cuando su var no esté definida va a ` +
          `resolver a su valor inicial y pisar a \`${shorthand}\`.`,
      ).toBe(true)
    }
  })

  /**
   * Los booleanos (`right`, `center`, `spanGridColumn`) se expresan como clase,
   * no como variable: son estáticos, así que Tailwind puede generarlos, y no
   * obligan a declarar longhands que después pisen su shorthand.
   */
  it('no declara longhands de margin ni grid-column', () => {
    expect(boxCss).not.toMatch(/^\s*margin-(left|right|top|bottom):/m)
    expect(boxCss).not.toMatch(/^\s*grid-column:/m)
  })

  /** Cada `--cx-*` que se consume tiene que estar calculado desde su par `-d`. */
  it('toda variable usada se deriva del par desktop/mobile', () => {
    // `(?!--)` excluye las líneas que DEFINEN una custom property: sin eso,
    // `--cx-gap: var(--cx-gap-d)` contaría a `--cx-gap-d` como "usada".
    const used = new Set(
      [...boxCss.matchAll(/^\s*(?!--)[a-z-]+:\s*var\((--cx-[\w-]+)/gm)].map((m) => m[1]),
    )
    const derived = new Set(
      [...boxCss.matchAll(/^\s*(--cx-[\w-]+):\s*var\(--cx-[\w-]+-d\)/gm)].map((m) => m[1]),
    )

    const huerfanas = [...used].filter((v) => v && !derived.has(v)).sort()
    expect(huerfanas).toEqual([])
  })
})
