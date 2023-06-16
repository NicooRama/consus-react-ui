import {render} from "../../../test/test.utils.tsx";
import {HamburgerButton} from "./HamburgerButton.tsx";

describe('<HamburgerButton />', () => {
    it('renders <HamburgerButton /> successfully', () => {
        const {getByTestId} = render(<HamburgerButton data-testid={'hamburger-button'} onClick={() => {}}/>)
        expect(getByTestId('hamburger-button')).toBeInTheDocument();
    });
});
