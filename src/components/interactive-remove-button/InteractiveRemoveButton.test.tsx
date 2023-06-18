import {InteractiveRemoveButton} from "./InteractiveRemoveButton.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<InteractiveRemoveButton />', () => {
    it('renders <InteractiveRemoveButton /> successfully', () => {
        const {getByTestId} = render(<InteractiveRemoveButton data-testid={'interactive-remove-button'} onClick={() => {}}/>)
        expect(getByTestId('interactive-remove-button')).toBeInTheDocument();
    });
});
