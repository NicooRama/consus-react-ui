import {NotFound} from "./NotFound.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<NotFound />', () => {
    it('renders <NotFound /> successfully', () => {
        const {getByTestId} = render(<NotFound data-testid={'not-found'} message={'Not Found'} onClick={() => {}}/>)
        expect(getByTestId('not-found')).toBeInTheDocument();
    });
});
