import {Spacing} from "./Spacing.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Spacing />', () => {
    it('renders <Spacing /> successfully', () => {
        const {getByTestId} = render(<Spacing data-testid={'spacing'}/>)
        expect(getByTestId('spacing')).toBeInTheDocument();
    });
});
    