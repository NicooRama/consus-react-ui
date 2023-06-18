import { Switch } from './Switch.tsx'
import { render } from '../../../test/test.utils.tsx'

describe('<Switch />', () => {
  it('renders <Switch /> successfully', () => {
    const { getByTestId } = render(
      <Switch
        data-testid={'switch'}
        checked={false}
        checkedText={'Foo'}
        onChange={() => {}}
        unCheckedText={'Bar'}
      />,
    )
    expect(getByTestId('switch')).toBeInTheDocument()
  })
})
