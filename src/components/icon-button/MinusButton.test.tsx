import {MinusButton} from "./MinusButton.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<MinusButton />', () => {
    it('renders <MinusButton /> successfully', () => {
        const {getByTestId} = render(<MinusButton data-testid={'minus-button'}/>)
        expect(getByTestId('minus-button')).toBeInTheDocument();
    });
});
    