import {ListPaginationBar} from "./ListPaginationBar.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<ListPaginationBar />', () => {
    it('renders <ListPaginationBar /> successfully', () => {
        const {getByTestId} = render(<ListPaginationBar data-testid={'list-pagination-bar'}
                                                        items={[]} onPageChange={() => {}}
        />)
        expect(getByTestId('list-pagination-bar')).toBeInTheDocument();
    });
});
