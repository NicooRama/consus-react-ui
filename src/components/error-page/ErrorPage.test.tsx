import {ErrorPage} from "./ErrorPage.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<ErrorPage />', () => {
    it('renders <ErrorPage /> successfully', () => {
        const {getByTestId} = render(<ErrorPage data-testid={'error-page'} onClick={() => {}}/>)
        expect(getByTestId('error-page')).toBeInTheDocument();
    });
});
