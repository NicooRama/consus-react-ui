import {Typeahead} from "./Typeahead.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<Typeahead />', () => {
    it('renders <Typeahead /> successfully', () => {
        const {getByRole} = render(<Typeahead id={'typeahead'} options={[]}/>)
        expect(getByRole('combobox')).toBeInTheDocument();
    });
});
