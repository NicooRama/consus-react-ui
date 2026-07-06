import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'

import { If } from './If'

describe('If', () => {
  it('renders children when condition is true', () => {
    render(
      <If condition={true}>
        <div data-testid="content">Content</div>
      </If>,
    )
    expect(screen.getByTestId('content')).toBeInTheDocument()
  })

  it('renders nothing when condition is false', () => {
    render(
      <If condition={false}>
        <div data-testid="content">Content</div>
      </If>,
    )
    expect(screen.queryByTestId('content')).not.toBeInTheDocument()
  })
})
