import { useCallback, useEffect, type ComponentPropsWithoutRef, forwardRef, type ComponentRef } from 'react'
import { LexicalComposer } from '@lexical/react/LexicalComposer'
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin'
import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary'
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin'
import { ListPlugin } from '@lexical/react/LexicalListPlugin'
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import type { EditorState, LexicalEditor } from 'lexical'
import { $getRoot, $insertNodes } from 'lexical'
import { HeadingNode, QuoteNode } from '@lexical/rich-text'
import { ListNode, ListItemNode } from '@lexical/list'
// Desde `@lexical/code-core`, no `@lexical/code`: el barrel de `@lexical/code`
// reexporta `@lexical/code-prism`, que arrastra prismjs entero + 15 gramáticas.
// RichInput no registra `CodeHighlightNode` ni llama a `registerCodeHighlighting`,
// así que el resaltado nunca se activa y todo ese peso era muerto. Peor: los
// `prismjs/components/prism-*.js` dependen del global `window.Prism`, que el
// wrapper CJS lazy de Rolldown setea recién después de que corren, y el build de
// producción de los consumidores muere con "Prism is not defined".
import { CodeNode } from '@lexical/code-core'
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html'
import { cx } from '../../../utils/cx'

import { RichInputControls } from './components/RichInputControls'

export interface RichInputProps extends Omit<ComponentPropsWithoutRef<'div'>, 'onChange'> {
  /** Called with the editor contents serialized to HTML on every content change. */
  onChange: (html: string) => void
  /** Initial contents, as an HTML string. */
  initialValue?: string
  /** Class applied to the outer container. */
  containerClassName?: string
  /** Optional placeholder shown while the editor is empty. */
  placeholder?: string
}

/** CSS class names Lexical assigns to each node type; styled by `EditorContainer` below. */
const editorTheme = {
  paragraph: 'ri-paragraph',
  quote: 'ri-quote',
  heading: {
    h1: 'ri-h1',
    h2: 'ri-h2',
    h3: 'ri-h3',
    h4: 'ri-h4',
    h5: 'ri-h5',
    h6: 'ri-h6',
  },
  list: {
    ul: 'ri-ul',
    ol: 'ri-ol',
    listitem: 'ri-li',
  },
  code: 'ri-code',
  text: {
    bold: 'ri-bold',
    italic: 'ri-italic',
    underline: 'ri-underline',
  },
}

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-rich-input-container', className)} {...props} />
  },
)

const EditorContainer = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function EditorContainer({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-rich-input-editor-container', className)} {...props} />
  },
)

/** One-shot plugin: parses the initial HTML into the editor without emitting an onChange. */
const InitialHtmlPlugin = ({ html }: { html: string }) => {
  const [editor] = useLexicalComposerContext()
  useEffect(() => {
    editor.update(
      () => {
        const dom = new DOMParser().parseFromString(html, 'text/html')
        const nodes = $generateNodesFromDOM(editor, dom)
        const root = $getRoot()
        root.clear()
        root.select()
        $insertNodes(nodes)
      },
      // The 'history-merge' tag makes OnChangePlugin ignore this programmatic load.
      { tag: 'history-merge' },
    )
    // Run once on mount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}

/**
 * Rich text editor built on Lexical. Drop-in replacement for the legacy draft-js
 * `RichInput`: same `onChange(html)` / `initialValue` / `containerClassName` API,
 * same toolbar (headings, quote, lists, code block, bold/italic/underline).
 */
export const RichInput = ({
  onChange,
  containerClassName = '',
  initialValue,
  placeholder,
  ...props
}: RichInputProps) => {
  const handleChange = useCallback(
    (editorState: EditorState, editor: LexicalEditor) => {
      editorState.read(() => {
        onChange($generateHtmlFromNodes(editor, null))
      })
    },
    [onChange],
  )

  const initialConfig = {
    namespace: 'ConsusRichInput',
    theme: editorTheme,
    nodes: [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode],
    onError: (error: Error) => {
      throw error
    },
  }

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <Container className={containerClassName} {...props}>
        <RichInputControls />
        <EditorContainer>
          <RichTextPlugin
            contentEditable={
              placeholder ? (
                <ContentEditable
                  className="ri-content"
                  aria-placeholder={placeholder}
                  placeholder={<div className="ri-placeholder">{placeholder}</div>}
                />
              ) : (
                <ContentEditable className="ri-content" />
              )
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
          <HistoryPlugin />
          <ListPlugin />
          <OnChangePlugin onChange={handleChange} ignoreSelectionChange />
          {initialValue ? <InitialHtmlPlugin html={initialValue} /> : null}
        </EditorContainer>
      </Container>
    </LexicalComposer>
  )
}
