import {Text} from "./Text.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Text />', () => {
    it('renders <Text /> successfully', () => {
        const {getByTestId} = render(<Text data-testid={'text'}>Text</Text>)
        expect(getByTestId('text')).toBeInTheDocument();
    });
});
