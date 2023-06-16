import {SelectEntityCard} from "./SelectEntityCard.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<SelectEntityCard />', () => {
    it('renders <SelectEntityCard /> successfully', () => {
        const {getByTestId} = render(<SelectEntityCard data-testid={'select-entity-card'} text={'Card'} />)
        expect(getByTestId('select-entity-card')).toBeInTheDocument();
    });
});
