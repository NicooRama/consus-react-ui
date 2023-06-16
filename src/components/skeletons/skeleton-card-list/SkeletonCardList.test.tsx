import {SkeletonCardList} from "./SkeletonCardList.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonCardList />', () => {
    it('renders <SkeletonCardList /> successfully', () => {
        const {getByTestId} = render(<SkeletonCardList data-testid={'card-list-skeleton'}/>)
        expect(getByTestId('card-list-skeleton')).toBeInTheDocument();
    });
});
