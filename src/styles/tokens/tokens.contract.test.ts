import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'


// Se lee del disco con `node:fs` y no con un import `?raw`: la config de Vitest
// tiene `css: false`, que stubea los imports de CSS — un `?raw` devuelve string vacío.
const here = dirname(fileURLToPath(import.meta.url))
const semanticRaw = readFileSync(join(here, 'semantic.css'), 'utf8')

/**
 * Los comentarios se quitan ANTES de parsear. Los bloques de documentación de
 * `semantic.css` mencionan los selectores (`[data-theme='dark']`), y buscarlos con
 * `indexOf` sobre el texto crudo matcheaba la mención en el comentario en vez del
 * bloque real — con lo que el test comparaba el bloque light contra sí mismo y
 * pasaba siempre.
 */
const stripComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '')

interface Block {
  selector: string
  tokens: Set<string>
}

/**
 * Parte el CSS en bloques `selector { … }`.
 *
 * Se clasifica por REGEX sobre el selector y no por `indexOf` de un string exacto:
 * el `?raw` de Vite normaliza comillas y whitespace, así que un match textual es
 * frágil. El regex tolera `[data-theme=dark]`, `[data-theme='dark']` y
 * `[data-theme="dark"]` por igual.
 *
 * `[^{}]` a ambos lados hace que los at-rules contenedores (`@media`) se salteen
 * solos: su "cuerpo" contiene llaves, así que nunca matchean.
 */
const parseBlocks = (css: string): Block[] =>
  Array.from(css.matchAll(/([^{}]+)\{([^{}]+)\}/g), (m) => ({
    selector: (m[1] ?? '').replace(/\s+/g, ' ').trim(),
    tokens: new Set(
      Array.from((m[2] ?? '').matchAll(/(--consus-[\w-]+)\s*:/g), (t) => t[1]).filter(
        (t): t is string => t !== undefined,
      ),
    ),
  })).filter((b) => b.tokens.size > 0)

const pick = (blocks: Block[], label: string, match: (selector: string) => boolean): Set<string> => {
  const found = blocks.filter((b) => match(b.selector))
  if (found.length === 0) throw new Error(`No se encontró el bloque: ${label}`)
  // Un mismo modo puede declararse en más de un bloque; se unen.
  return new Set(found.flatMap((b) => [...b.tokens]))
}

const THEME = (mode: string) => new RegExp(`data-theme\\s*=\\s*['"]?${mode}['"]?`)

describe('contrato de tokens', () => {
  const blocks = parseBlocks(stripComments(semanticRaw))

  /** El bloque light: `:root, [data-theme='light']`. */
  const light = () => pick(blocks, 'light', (s) => THEME('light').test(s) && !s.includes(':not('))
  /** El dark explícito: `[data-theme='dark']`, sin `:not()`. */
  const darkExplicito = () =>
    pick(blocks, 'dark explícito', (s) => THEME('dark').test(s) && !s.includes(':not('))
  /** El dark por preferencia del SO, dentro de `@media`: usa `:not()`. */
  const darkDelSistema = () => pick(blocks, 'dark del sistema', (s) => s.includes(':not('))

  /**
   * La invariante central del sistema. Un token que exista en un modo y falte en
   * el otro produce un `var()` sin valor, y CSS falla en silencio: el elemento
   * hereda o queda transparente, sin error en consola.
   */
  it('light y dark exponen exactamente el mismo set de tokens', () => {
    const l = light()
    const d = darkExplicito()

    const soloEnLight = [...l].filter((t) => !d.has(t)).sort()
    const soloEnDark = [...d].filter((t) => !l.has(t)).sort()

    expect({ soloEnLight, soloEnDark }).toEqual({ soloEnLight: [], soloEnDark: [] })
  })

  /**
   * El bloque de `prefers-color-scheme: dark` es una copia del de `[data-theme='dark']`
   * (no se puede referenciar un bloque desde otro en CSS plano). Si divergen, el
   * modo automático del sistema y el manual dejan de coincidir — un bug muy difícil
   * de ver porque requiere cambiar la preferencia del SO para reproducirlo.
   */
  it('el dark del sistema coincide con el dark explícito', () => {
    const explicito = darkExplicito()
    const delSistema = darkDelSistema()

    const faltantes = [...explicito].filter((t) => !delSistema.has(t)).sort()
    expect(faltantes).toEqual([])
  })

  /**
   * Cada intent debe exponer las mismas 8 claves. Ese contrato uniforme es lo que
   * permite construir una variante por interpolación de nombre, sin CSS condicional.
   */
  it('los 6 intents exponen el mismo set de roles', () => {
    const l = light()
    const intents = ['brand', 'neutral', 'success', 'warning', 'danger', 'info']
    const roles = [
      'bg-{i}-solid',
      'bg-{i}-solid-hover',
      'bg-{i}-solid-active',
      'bg-{i}-soft',
      'bg-{i}-soft-hover',
      'bg-{i}-plain-hover',
      'fg-{i}',
      'border-{i}',
    ]

    const faltantes = intents.flatMap((i) =>
      roles.map((r) => `--consus-${r.replace('{i}', i)}`).filter((token) => !l.has(token)),
    )

    expect(faltantes).toEqual([])
  })
})
