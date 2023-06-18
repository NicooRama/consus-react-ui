import {Tag} from "./Tag.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Tag />', () => {
    it('renders <Tag /> successfully', () => {
        const {getByTestId} = render(<Tag data-testid={'tag'}>Tag</Tag>)
        expect(getByTestId('tag')).toBeInTheDocument();
    });
});
