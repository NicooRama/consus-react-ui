import {NotFoundPage} from "./NotFoundPage.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<NotFoundPage />', () => {
    it('renders <NotFoundPage /> successfully', () => {
        const {getByTestId} = render(<NotFoundPage data-testid={'not-found-page'} message={'Not found'} onClick={() => {}}/>)
        expect(getByTestId('not-found-page')).toBeInTheDocument();
    });
});
