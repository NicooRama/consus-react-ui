import {NotFoundCard} from "./NotFoundCard.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<NotFoundCard />', () => {
    it('renders <NotFoundCard /> successfully', () => {
        const {getByTestId} = render(<NotFoundCard data-testid={'not-found-card'} message={'Card'} onClick={() => {}}/>)
        expect(getByTestId('not-found-card')).toBeInTheDocument();
    });
});
