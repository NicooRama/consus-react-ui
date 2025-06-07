import { SearchInput } from "../SearchInput";
import {render} from "@test/test.utils";

describe('<SearchInput />', () => {
    it('renders <SearchInput /> successfully', () => {
        const {getByTestId} = render(<SearchInput
            onValueChange={jest.fn()}
            data-testid={'search-input'}/>)
        expect(getByTestId('search-input')).toBeInTheDocument();
    });
});
