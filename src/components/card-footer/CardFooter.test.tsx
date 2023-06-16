import { CardFooter } from './CardFooter.tsx'
import {renderWithRouter} from '../../../test/test.utils.tsx'

describe('<CardFooter />', () => {
  it('renders <CardFooter /> successfully', () => {
    const { getByTestId } = renderWithRouter(
      <CardFooter
        data-testid={'card-footer'}
        confirmationRemoveMessage={'Message'}
        editLink={'/edit'}
        editTitle={'Title'}
        onClickRemove={() => {}}
        removeTitle={'Remove title'}
      />,
    )
    expect(getByTestId('card-footer')).toBeInTheDocument()
  })
})
