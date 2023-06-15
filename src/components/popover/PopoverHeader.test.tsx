import {PopoverHeader} from "./PopoverHeader.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<PopoverHeader />', () => {
    it('renders <PopoverHeader /> successfully', () => {
        const {getByTestId} = render(<PopoverHeader data-testid={'popover-header'} onClose={() => {}}>Header</PopoverHeader>)
        expect(getByTestId('popover-header')).toBeInTheDocument();
    });
});
