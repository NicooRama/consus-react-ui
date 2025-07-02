import { SortOrder } from "../SortOrder";
import {render} from "../../../../../test/test.utils";
describe('<SortOrder />', () => {
    it('renders <SortOrder /> successfully', () => {
        const {getByTestId} = render(<SortOrder data-testid={'sort-order'}/>)
        expect(getByTestId('sort-order')).toBeInTheDocument();
    });
});
