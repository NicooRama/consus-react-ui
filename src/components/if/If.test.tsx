import {If} from "./If.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<If />', () => {
    it('renders <If /> successfully', () => {
        const {getByTestId} = render(<If data-testid={'if'} children={'Foo'} condition={true}/>)
        expect(getByTestId('if')).toBeInTheDocument();
    });
});
