import {Container} from "./Container.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Container />', () => {
    it('renders <Container /> successfully', () => {
        const {getByTestId} = render(<Container data-testid={'container'}>Content</Container>)
        expect(getByTestId('container')).toBeInTheDocument();
    });
});
