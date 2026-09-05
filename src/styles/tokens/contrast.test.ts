import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'

/**
 * CONTRASTE — el test que hace verificable la capa rol→rampa.
 *
 * Existe por un caso concreto: al pasar la marca de azul a naranja, `bg-brand-solid`
 * seguía apuntando a {600} y el blanco encima cayó a 3.28:1. El sistema no se
 * rompió — se puso ilegible sin que nada avisara, que es peor.
 *
 * Lo que se verifica es el par que el usuario realmente ve, no un valor suelto:
 * cada `bg-*-solid` contra su `fg-on-*-solid`, y cada `bg-*-soft` contra su
 * `fg-*`. En los dos modos, porque en dark los solids son {500} y el resultado
 * se invierte.
 *
 * Se lee del disco con `node:fs` y no con un import `?raw`: la config de Vitest
 * tiene `css: false`, que stubea los imports de CSS y devolvería string vacío.
 */

const here = dirname(fileURLToPath(import.meta.url))
const read = (f: string) => readFileSync(join(here, f), 'utf8')

const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')

interface Block {
  selector: string
  decls: Map<string, string>
}

const parseBlocks = (css: string): Block[] =>
  Array.from(css.matchAll(/([^{}]+)\{([^{}]+)\}/g), (m) => ({
    selector: (m[1] ?? '').replace(/\s+/g, ' ').trim(),
    decls: new Map(
      Array.from((m[2] ?? '').matchAll(/(--consus-[\w-]+)\s*:\s*([^;]+);/g), (d) => [
        d[1] as string,
        (d[2] as string).trim(),
      ]),
    ),
  })).filter((b) => b.decls.size > 0)

const THEME = (mode: string) => new RegExp(`data-theme\\s*=\\s*['"]?${mode}['"]?`)

/** Une los bloques que aplican a un modo en un solo diccionario. */
const flatten = (blocks: Block[], match: (s: string) => boolean): Map<string, string> => {
  const out = new Map<string, string>()
  for (const b of blocks.filter((x) => match(x.selector)))
    for (const [k, v] of b.decls) out.set(k, v)
  return out
}

// ── Color ────────────────────────────────────────────────────────────────────

/**
 * Resuelve una cadena de `var()` hasta llegar a un hex.
 *
 * Devuelve `null` en vez de tirar cuando el valor no es un color plano
 * (`color-mix`, `transparent`): esos son fondos translúcidos y su contraste
 * depende de lo que tengan debajo, así que no se pueden evaluar en aislamiento.
 */
const resolve = (name: string, scope: Map<string, string>, depth = 0): string | null => {
  if (depth > 12) return null
  const raw = scope.get(name)
  if (raw === undefined) return null
  if (/^#[0-9a-f]{6}$/i.test(raw)) return raw.toLowerCase()
  const ref = /^var\(\s*(--consus-[\w-]+)\s*\)$/.exec(raw)
  return ref ? resolve(ref[1] as string, scope, depth + 1) : null
}

const channel = (c: number) => {
  const s = c / 255
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
}

const luminance = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16)
  return (
    0.2126 * channel((n >> 16) & 255) +
    0.7152 * channel((n >> 8) & 255) +
    0.0722 * channel(n & 255)
  )
}

const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

// ── Escenario ────────────────────────────────────────────────────────────────

const INTENTS = ['brand', 'neutral', 'success', 'warning', 'danger', 'info'] as const

/**
 * 4.5:1 y no 3:1.
 *
 * El umbral relajado de WCAG es solo para "texto grande" — 24px, o 18.7px en
 * negrita. La etiqueta de un botón de la librería es 15px semibold, así que no
 * califica. Usar 3:1 acá sería medir contra un criterio que no aplica.
 */
const AA = 4.5

describe('contraste de los pares de intent', () => {
  const blocks = parseBlocks(stripComments(read('primitives.css') + '\n' + read('semantic.css')))

  /** Las primitivas viven en un `:root` suelto y valen para los dos modos. */
  const base = flatten(blocks, (s) => s === ':root')

  const scopeFor = (mode: 'light' | 'dark') => {
    const scoped = flatten(blocks, (s) =>
      mode === 'light'
        ? THEME('light').test(s) && !s.includes(':not(')
        : THEME('dark').test(s) && !s.includes(':not('),
    )
    return new Map([...base, ...scoped])
  }

  for (const mode of ['light', 'dark'] as const) {
    describe(mode, () => {
      const scope = scopeFor(mode)

      it.each(INTENTS)('texto sobre %s-solid llega a AA', (intent) => {
        const bg = resolve(`--consus-bg-${intent}-solid`, scope)
        const fg = resolve(`--consus-fg-on-${intent}-solid`, scope)
        expect(bg, `--consus-bg-${intent}-solid no resuelve a un hex`).not.toBeNull()
        expect(fg, `--consus-fg-on-${intent}-solid no resuelve a un hex`).not.toBeNull()
        expect(contrast(fg as string, bg as string)).toBeGreaterThanOrEqual(AA)
      })

      it.each(INTENTS)('fg-%s sobre su soft llega a AA', (intent) => {
        const bg = resolve(`--consus-bg-${intent}-soft`, scope)
        const fg = resolve(`--consus-fg-${intent}`, scope)
        // En dark los `soft` son `color-mix(… , transparent)`: el contraste real
        // depende de la superficie de abajo, así que no se evalúan acá.
        if (bg === null) return
        expect(fg, `--consus-fg-${intent} no resuelve a un hex`).not.toBeNull()
        expect(contrast(fg as string, bg as string)).toBeGreaterThanOrEqual(AA)
      })

      it('el texto por defecto llega a AA sobre canvas y sobre surface', () => {
        const fg = resolve('--consus-fg-default', scope) as string
        for (const surface of ['--consus-bg-canvas', '--consus-bg-surface']) {
          const bg = resolve(surface, scope) as string
          expect(contrast(fg, bg), `fg-default sobre ${surface}`).toBeGreaterThanOrEqual(AA)
        }
      })

      it('el texto atenuado llega a AA sobre surface', () => {
        const bg = resolve('--consus-bg-surface', scope) as string
        for (const token of ['--consus-fg-muted', '--consus-fg-subtle']) {
          const fg = resolve(token, scope) as string
          expect(contrast(fg, bg), `${token} sobre surface`).toBeGreaterThanOrEqual(AA)
        }
      })
    })
  }
})
