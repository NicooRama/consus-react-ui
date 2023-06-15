import {PlusButton} from "./PlusButton.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<PlusButton />', () => {
    it('renders <PlusButton /> successfully', () => {
        const {getByTestId} = render(<PlusButton data-testid={'plus-button'}/>)
        expect(getByTestId('plus-button')).toBeInTheDocument();
    });
});
    