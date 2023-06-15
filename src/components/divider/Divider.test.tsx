import {Divider} from "./Divider.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Divider />', () => {
    it('renders <Divider /> successfully', () => {
        const {getByTestId} = render(<Divider data-testid={'divider'}/>)
        expect(getByTestId('divider')).toBeInTheDocument();
    });
});
    