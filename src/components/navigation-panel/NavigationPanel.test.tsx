import {NavigationPanel} from "./NavigationPanel.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<NavigationPanel />', () => {
    it('renders <NavigationPanel /> successfully', () => {
        const {getByTestId} = render(<NavigationPanel data-testid={'navigation-panel'}/>)
        expect(getByTestId('navigation-panel')).toBeInTheDocument();
    });
});
    