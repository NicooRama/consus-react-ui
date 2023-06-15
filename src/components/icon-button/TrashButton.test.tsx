import {TrashButton} from "./TrashButton.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<TrashButton />', () => {
    it('renders <TrashButton /> successfully', () => {
        const {getByTestId} = render(<TrashButton data-testid={'trash-button'}/>)
        expect(getByTestId('trash-button')).toBeInTheDocument();
    });
});
    