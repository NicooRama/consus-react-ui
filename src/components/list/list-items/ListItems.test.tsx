import {ListItems} from "./ListItems.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<ListItems />', () => {
    it('renders <ListItems /> successfully', () => {
        const {getByTestId} = render(<ListItems data-testid={'list-items'}><li>Foo</li></ListItems>)
        expect(getByTestId('list-items')).toBeInTheDocument();
    });
});
