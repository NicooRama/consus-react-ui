import {NewEntityCard} from "./NewEntityCard.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<NewEntityCard />', () => {
    it('renders <NewEntityCard /> successfully', () => {
        const {getByTestId} = render(<NewEntityCard data-testid={'new-entity-card'} description={'Description'} onClick={() => {}}/>)
        expect(getByTestId('new-entity-card')).toBeInTheDocument();
    });
});
