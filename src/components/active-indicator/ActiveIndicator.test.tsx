import {ActiveIndicator} from "./ActiveIndicator.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<ActiveIndicator />', () => {
    it('renders <ActiveIndicator /> successfully', () => {
        const {getByTestId} = render(<ActiveIndicator data-testid={'active-indicator'}/>)
        expect(getByTestId('active-indicator')).toBeInTheDocument();
    });
});
    