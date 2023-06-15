import {SubstractButton} from "./SubstractButton.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<SubstractButton />', () => {
    it('renders <SubstractButton /> successfully', () => {
        const {getByTestId} = render(<SubstractButton data-testid={'substract-button'}/>)
        expect(getByTestId('substract-button')).toBeInTheDocument();
    });
});
    