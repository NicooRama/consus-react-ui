import {RichInput} from "./RichInput.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<RichInput />', () => {
    it('renders <RichInput /> successfully', () => {
        const {getByTestId} = render(<RichInput data-testid={'rich-input'} onChange={() => {}}/>)
        expect(getByTestId('rich-input')).toBeInTheDocument();
    });
});
