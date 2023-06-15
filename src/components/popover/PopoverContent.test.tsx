import {PopoverContent} from "./PopoverContent.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<PopoverContent />', () => {
    it('renders <PopoverContent /> successfully', () => {
        const {getByTestId} = render(<PopoverContent data-testid={'popover-content'}>Content</PopoverContent>)
        expect(getByTestId('popover-content')).toBeInTheDocument();
    });
});
