import {render} from "../../../test/test.utils.tsx";
import {Card} from "./Card.tsx";

describe('<Card />', () => {
    it('renders <Card /> successfully', () => {
        const {getByTestId} = render(<Card data-testid={'card'}>Card</Card>)
        expect(getByTestId('card')).toBeInTheDocument();
    });
});
