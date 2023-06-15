import {PaginationBar} from "./PaginationBar.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<PaginationBar />', () => {
    it('renders <PaginationBar /> successfully', () => {
        const {getByTestId} = render(<PaginationBar data-testid={'pagination-bar'} pageCount={15} onChange={() => {}}/>)
        expect(getByTestId('pagination-bar')).toBeInTheDocument();
    });
});
