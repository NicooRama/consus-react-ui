import {OptionSelector} from "./OptionSelector.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<OptionSelector />', () => {
    it('renders <OptionSelector /> successfully', () => {
        const {getByTestId} = render(<OptionSelector data-testid={'option-selector'} onChange={() => {}} options={['Item 1', 'Item 2']}/>)
        expect(getByTestId('option-selector')).toBeInTheDocument();
    });
});
