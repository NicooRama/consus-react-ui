import {RadioButton} from "./RadioButton.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<RadioButton />', () => {
    it('renders <RadioButton /> successfully', () => {
        const {getByTestId} = render(<RadioButton data-testid={'radio-button'} onCheck={() => {}}/>)
        expect(getByTestId('radio-button')).toBeInTheDocument();
    });
});
