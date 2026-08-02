/// <reference types="vitest/config" />
import { readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import pkg from './package.json'

/**
 * One lib entry per source module (excluding stories/tests). Multi-entry output means
 * each component compiles to its own file, so a consumer importing `{ Button }` only
 * pulls Button's module graph — the toast/router/tooltip modules (and their peer deps)
 * are never loaded unless something the consumer uses actually imports them.
 */
const collectEntries = (dir: string): Record<string, string> => {
  const entries: Record<string, string> = {}
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      Object.assign(entries, collectEntries(full))
    } else if (
      /\.tsx?$/.test(name) &&
      !name.endsWith('.d.ts') &&
      !/\.(stories|test)\.tsx?$/.test(name)
    ) {
      const key = relative('src', full).replace(/\.tsx?$/, '').replace(/\\/g, '/')
      entries[key] = resolve(full)
    }
  }
  return entries
}

/**
 * Everything the consumer installs (deps + peers) is left external so it is NOT
 * bundled into our output. Bundling third-party CJS packages into the ESM build is
 * what produced `Dynamic require of "react/jsx-runtime" is not supported` — their
 * internal `require()` calls survived into the ESM bundle. As externals they become
 * plain `import` statements the host bundler resolves normally.
 */
const externalPackages = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys(pkg.dependencies ?? {}),
]

const isExternal = (id: string): boolean => {
  // Third-party CSS (incl. `?inline`) must stay bundled into consus-ui.css.
  if (id.includes('?inline') || id.endsWith('.css')) return false
  return externalPackages.some((name) => id === name || id.startsWith(`${name}/`))
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Compila el CSS de Tailwind DENTRO de este build. El consumidor recibe
    // `consus-ui.css` ya generado y no necesita instalar ni configurar Tailwind:
    // ninguno de los 8 proyectos que hoy consumen la librería cambia su build.
    tailwindcss(),
    dts({
      include: ['src'],
      exclude: ['**/*.stories.tsx', '**/*.test.tsx', '**/*.test.ts', 'vitest.setup.ts'],
      insertTypesEntry: true,
      // Keep per-file declarations so IDE "go to definition" lands on the right symbol.
      rollupTypes: false,
    }),
  ],
  build: {
    lib: {
      entry: collectEntries(resolve(__dirname, 'src')),
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: isExternal,
      output: {
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (asset) =>
          asset.names?.some((n) => n.endsWith('.css')) ? 'consus-ui.css' : '[name][extname]',
      },
    },
    sourcemap: true,
    cssCodeSplit: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: false,
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
