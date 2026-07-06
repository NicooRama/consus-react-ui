import { useCallback, useEffect, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'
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
import { CodeNode } from '@lexical/code'
import { $generateHtmlFromNodes, $generateNodesFromDOM } from '@lexical/html'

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

const Container = styled.div`
  background: ${({ theme }) => theme.colors.gray.white};
  border: ${({ theme }) => theme.border};
  border-radius: ${({ theme }) => theme.borderRadius}px;
  font-size: ${({ theme }) => theme.font.size.xs}px;
  padding: ${({ theme }) => theme.spacing.sm}px;
`

const EditorContainer = styled.div`
  position: relative;
  border-top: ${({ theme }) => theme.border};
  cursor: text;
  font-size: ${({ theme }) => theme.font.size.xs}px;
  margin-top: ${({ theme }) => theme.spacing.xs}px;

  .ri-content {
    min-height: 100px;
    padding-top: ${({ theme }) => theme.spacing.xs}px;
    outline: none;
    overflow-wrap: anywhere;
  }

  .ri-placeholder {
    position: absolute;
    top: ${({ theme }) => theme.spacing.xs}px;
    left: 0;
    pointer-events: none;
    user-select: none;
    color: ${({ theme }) => theme.colors.inputs.placeholder};
  }

  .ri-paragraph {
    margin: 0 0 ${({ theme }) => theme.spacing.xs}px;
  }

  .ri-bold {
    font-weight: ${({ theme }) => theme.font.weight.bold};
  }
  .ri-italic {
    font-style: italic;
  }
  .ri-underline {
    text-decoration: underline;
  }

  .ri-quote {
    border-left: 5px solid ${({ theme }) => theme.colors.gray.light};
    color: ${({ theme }) => theme.colors.gray.darken};
    font-style: italic;
    margin: ${({ theme }) => theme.spacing.md}px 0;
    padding: ${({ theme }) => theme.spacing.sm}px ${({ theme }) => theme.spacing.lg}px;
  }

  .ri-ul,
  .ri-ol {
    margin: 0 0 ${({ theme }) => theme.spacing.xs}px;
    padding-left: ${({ theme }) => theme.spacing.xlg}px;
  }
  .ri-ul {
    list-style: disc outside;
  }
  .ri-ol {
    list-style: decimal outside;
  }

  .ri-code {
    display: block;
    background-color: ${({ theme }) => theme.colors.gray.lightest};
    font-family: 'Inconsolata', 'Menlo', 'Consolas', monospace;
    padding: ${({ theme }) => theme.spacing.sm}px;
    border-radius: ${({ theme }) => theme.borderRadius}px;
    white-space: pre-wrap;
  }
`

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
