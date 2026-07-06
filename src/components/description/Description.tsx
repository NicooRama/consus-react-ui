import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import styled from 'styled-components'

const Container = styled.div`
  word-break: break-all;

  p:first-of-type {
    margin: 0;
  }

  p,
  ul,
  ol,
  pre,
  blockquote {
    margin-top: ${({ theme }) => theme.spacing.xs}px;
    margin-bottom: ${({ theme }) => theme.spacing.xs}px;
  }

  pre {
    background-color: ${({ theme }) => theme.colors.gray.lightest};
    padding: ${({ theme }) => theme.spacing.xs}px;
    border-radius: ${({ theme }) => theme.borderRadius}px;
  }

  blockquote {
    border-left: 4px solid ${({ theme }) => theme.colors.gray.lighten};
    color: ${({ theme }) => theme.colors.gray.darken};
    font-family: 'Hoefler Text', 'Georgia', serif;
    font-style: italic;
    margin-left: 0;
    margin-right: 0;
    padding: ${({ theme }) => theme.spacing.xs}px ${({ theme }) => theme.spacing.sm}px;
  }

  ul,
  ol {
    padding-left: 24px;

    ul,
    ol {
      margin: 0;
    }
  }
`

export interface DescriptionProps extends Omit<ComponentPropsWithoutRef<'div'>, 'children'> {
  /** HTML string rendered via `dangerouslySetInnerHTML`. */
  content: string
}

export const Description = forwardRef<HTMLDivElement, DescriptionProps>(function Description(
  { content, ...props },
  ref,
) {
  return <Container ref={ref} dangerouslySetInnerHTML={{ __html: content }} {...props} />
})
