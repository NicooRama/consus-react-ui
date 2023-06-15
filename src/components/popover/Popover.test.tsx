import {Popover} from "./Popover.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Popover />', () => {
    it('renders <Popover /> successfully', () => {
        const {getByTestId} = render(<Popover data-testid={'popover'}/>)
        expect(getByTestId('popover')).toBeInTheDocument();
    });
});
    