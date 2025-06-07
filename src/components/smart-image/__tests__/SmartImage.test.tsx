import { SmartImage } from "../SmartImage";
import {render} from "@test/test.utils";

describe('<SmartImage />', () => {
    it('renders <SmartImage /> successfully', () => {
        const {getByTestId} = render(<SmartImage data-testid={'smart-image'}/>)
        expect(getByTestId('smart-image')).toBeInTheDocument();
    });
});
