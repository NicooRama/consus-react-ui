import {ListCard} from "./ListCard.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<ListCard />', () => {
    it('renders <ListCard /> successfully', () => {
        const {getByTestId} = render(<ListCard data-testid={'list-card'}>Card</ListCard>)
        expect(getByTestId('list-card')).toBeInTheDocument();
    });
});
