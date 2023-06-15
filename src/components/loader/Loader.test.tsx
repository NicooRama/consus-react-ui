import {Loader} from "./Loader.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Loader />', () => {
    it('renders <Loader /> successfully', () => {
        const {getByTestId} = render(<Loader data-testid={'loader'}/>)
        expect(getByTestId('loader')).toBeInTheDocument();
    });
});
    