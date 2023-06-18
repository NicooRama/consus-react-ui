import {TagList} from "./TagList.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<TagList />', () => {
    it('renders <TagList /> successfully', () => {
        const {getByTestId} = render(<TagList data-testid={'tag-list'} items={[]}/>)
        expect(getByTestId('tag-list')).toBeInTheDocument();
    });
});
