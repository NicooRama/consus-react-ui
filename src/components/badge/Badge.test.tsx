import {Badge} from "./Badge.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Badge />', () => {
    it('renders <Badge /> successfully', () => {
        const {getByTestId} = render(<Badge data-testid={'badge'}>Badge</Badge>)
        expect(getByTestId('badge')).toBeInTheDocument();
    });
});
