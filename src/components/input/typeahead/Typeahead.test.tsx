import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Typeahead } from './Typeahead'

describe('Typeahead', () => {
  it('conserva consus-typeahead aunque el caller pase su propio className', () => {
    const { container } = render(
      <Typeahead id="t" options={['Monotributo']} className="form-input-control" />,
    )
    const wrapper = container.querySelector('.rbt')
    expect(wrapper?.classList.contains('consus-typeahead')).toBe(true)
    expect(wrapper?.classList.contains('form-input-control')).toBe(true)
  })
})
