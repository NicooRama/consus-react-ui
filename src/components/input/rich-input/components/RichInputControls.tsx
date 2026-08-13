import { useCallback, useEffect, useState, type MouseEvent, forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from 'react'
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext'
import {
  $getSelection,
  $isRangeSelection,
  $createParagraphNode,
  FORMAT_TEXT_COMMAND,
  type TextFormatType,
} from 'lexical'
import { $setBlocksType } from '@lexical/selection'
import {
  $createHeadingNode,
  $createQuoteNode,
  $isHeadingNode,
  $isQuoteNode,
  type HeadingTagType,
} from '@lexical/rich-text'
import {
  $isListNode,
  INSERT_ORDERED_LIST_COMMAND,
  INSERT_UNORDERED_LIST_COMMAND,
  REMOVE_LIST_COMMAND,
} from '@lexical/list'
// Ver el comentario en RichInput.tsx: `@lexical/code-core` en lugar del barrel
// `@lexical/code`, que arrastra prismjs sin que lo usemos.
import { $createCodeNode, $isCodeNode } from '@lexical/code-core'
import { cx } from '../../../../utils/cx'

import { icons } from '../../../icon/icons'
import { RichInputControlButton } from './RichInputControlButton'

/** Block-level style tokens — kept identical to the legacy draft-js API. */
type BlockStyle =
  | 'paragraph'
  | 'header-one'
  | 'header-two'
  | 'header-three'
  | 'header-four'
  | 'header-five'
  | 'header-six'
  | 'blockquote'
  | 'unordered-list-item'
  | 'ordered-list-item'
  | 'code-block'

/** Inline style tokens — kept identical to the legacy draft-js API. */
type InlineStyle = 'BOLD' | 'ITALIC' | 'UNDERLINE'

const BLOCK_TYPES: { label: string; icon: (typeof icons)[keyof typeof icons]; style: BlockStyle }[] = [
  { label: 'Encabezado 1', icon: icons.h1, style: 'header-one' },
  { label: 'Encabezado 2', icon: icons.h2, style: 'header-two' },
  { label: 'Encabezado 3', icon: icons.h3, style: 'header-three' },
  { label: 'Encabezado 4', icon: icons.h4, style: 'header-four' },
  { label: 'Encabezado 5', icon: icons.h5, style: 'header-five' },
  { label: 'Encabezado 6', icon: icons.h6, style: 'header-six' },
  { label: 'Cita', icon: icons.quote, style: 'blockquote' },
  { label: 'Lista', icon: icons.unorderedList, style: 'unordered-list-item' },
  { label: 'Lista ordenada', icon: icons.orderedList, style: 'ordered-list-item' },
  { label: 'Bloque', icon: icons.code, style: 'code-block' },
]

const INLINE_STYLES: { label: string; icon: (typeof icons)[keyof typeof icons]; style: InlineStyle }[] = [
  { label: 'Negrita', icon: icons.bold, style: 'BOLD' },
  { label: 'Cursiva', icon: icons.italic, style: 'ITALIC' },
  { label: 'Subrayado', icon: icons.underline, style: 'UNDERLINE' },
]

const HEADING_STYLE_TO_TAG: Record<string, HeadingTagType> = {
  'header-one': 'h1',
  'header-two': 'h2',
  'header-three': 'h3',
  'header-four': 'h4',
  'header-five': 'h5',
  'header-six': 'h6',
}

const HEADING_TAG_TO_STYLE: Record<HeadingTagType, BlockStyle> = {
  h1: 'header-one',
  h2: 'header-two',
  h3: 'header-three',
  h4: 'header-four',
  h5: 'header-five',
  h6: 'header-six',
}

const INLINE_STYLE_TO_FORMAT: Record<InlineStyle, TextFormatType> = {
  BOLD: 'bold',
  ITALIC: 'italic',
  UNDERLINE: 'underline',
}

const Container = forwardRef<ComponentRef<'div'>, ComponentPropsWithoutRef<'div'>>(
  function Container({ className = '', ...props }, ref) {
    return <div ref={ref} className={cx('consus-rich-input-controls-container', className)} {...props} />
  },
)

/** Lexical toolbar plugin: renders block/inline toggles and reflects the current selection. */
export const RichInputControls = () => {
  const [editor] = useLexicalComposerContext()
  const [activeBlock, setActiveBlock] = useState<BlockStyle>('paragraph')
  const [activeInline, setActiveInline] = useState<Set<InlineStyle>>(new Set())

  const syncToolbar = useCallback(() => {
    const selection = $getSelection()
    if (!$isRangeSelection(selection)) return

    const nextInline = new Set<InlineStyle>()
    if (selection.hasFormat('bold')) nextInline.add('BOLD')
    if (selection.hasFormat('italic')) nextInline.add('ITALIC')
    if (selection.hasFormat('underline')) nextInline.add('UNDERLINE')
    setActiveInline(nextInline)

    const anchorNode = selection.anchor.getNode()
    const element = anchorNode.getKey() === 'root' ? anchorNode : anchorNode.getTopLevelElementOrThrow()

    let block: BlockStyle = 'paragraph'
    if ($isListNode(element)) {
      block = element.getListType() === 'number' ? 'ordered-list-item' : 'unordered-list-item'
    } else if ($isHeadingNode(element)) {
      block = HEADING_TAG_TO_STYLE[element.getTag()]
    } else if ($isQuoteNode(element)) {
      block = 'blockquote'
    } else if ($isCodeNode(element)) {
      block = 'code-block'
    }
    setActiveBlock(block)
  }, [])

  useEffect(
    () =>
      editor.registerUpdateListener(({ editorState }) => {
        editorState.read(syncToolbar)
      }),
    [editor, syncToolbar],
  )

  const toggleBlock = (style: BlockStyle) => {
    if (style === 'unordered-list-item') {
      editor.dispatchCommand(
        activeBlock === 'unordered-list-item' ? REMOVE_LIST_COMMAND : INSERT_UNORDERED_LIST_COMMAND,
        undefined,
      )
      return
    }
    if (style === 'ordered-list-item') {
      editor.dispatchCommand(
        activeBlock === 'ordered-list-item' ? REMOVE_LIST_COMMAND : INSERT_ORDERED_LIST_COMMAND,
        undefined,
      )
      return
    }

    const isActive = activeBlock === style
    editor.update(() => {
      const selection = $getSelection()
      if (!$isRangeSelection(selection)) return
      $setBlocksType(selection, () => {
        if (isActive) return $createParagraphNode()
        if (style === 'blockquote') return $createQuoteNode()
        if (style === 'code-block') return $createCodeNode()
        const tag = HEADING_STYLE_TO_TAG[style]
        return tag ? $createHeadingNode(tag) : $createParagraphNode()
      })
    })
  }

  const toggleInline = (style: InlineStyle) => {
    editor.dispatchCommand(FORMAT_TEXT_COMMAND, INLINE_STYLE_TO_FORMAT[style])
  }

  const handleToggle =
    (fn: () => void) =>
    (e: MouseEvent<HTMLSpanElement>): void => {
      // preventDefault keeps the editor selection so the format applies to it.
      e.preventDefault()
      fn()
    }

  return (
    <Container>
      {BLOCK_TYPES.map((type) => (
        <RichInputControlButton
          key={type.label}
          label={type.label}
          icon={type.icon}
          active={type.style === activeBlock}
          onMouseDown={handleToggle(() => toggleBlock(type.style))}
        />
      ))}
      {INLINE_STYLES.map((type) => (
        <RichInputControlButton
          key={type.label}
          label={type.label}
          icon={type.icon}
          active={activeInline.has(type.style)}
          onMouseDown={handleToggle(() => toggleInline(type.style))}
        />
      ))}
    </Container>
  )
}
