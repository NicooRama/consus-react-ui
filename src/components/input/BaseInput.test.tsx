import {BaseInput} from "./BaseInput.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<BaseInput />', () => {
    it('renders <BaseInput /> successfully', () => {
        const {getByTestId} = render(<BaseInput data-testid={'base-input'}/>)
        expect(getByTestId('base-input')).toBeInTheDocument();
    });
});
    