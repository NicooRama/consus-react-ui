import {SkeletonList} from "./SkeletonList.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonList />', () => {
    it('renders <SkeletonList /> successfully', () => {
        const {getByTestId} = render(<SkeletonList data-testid={'skeleton-list'} cardWidth={'85px'}/>)
        expect(getByTestId('skeleton-list')).toBeInTheDocument();
    });
});
