import {Description} from "./Description.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Description />', () => {
    it('renders <Description /> successfully', () => {
        const {getByTestId} = render(<Description data-testid={'description'} content={'contenido'}/>)
        expect(getByTestId('description')).toBeInTheDocument();
    });
});
