import { TopSidebar } from './TopSidebar.tsx'
import { renderWithRouter } from '../../../test/test.utils.tsx'
import { icons } from '../icon/icons.ts'

describe('<TopSidebar />', () => {
  it('renders <TopSidebar /> successfully', () => {
    const { getByTestId } = renderWithRouter(
      <TopSidebar
        data-testid={'top-sidebar'}
        topButtons={[
          {
            id: 'button-1',
            label: 'Button 1',
            to: '/button-1',
            icon: icons.user,
          },
        ]}
      />,
    )
    expect(getByTestId('top-sidebar')).toBeInTheDocument()
  })
})
