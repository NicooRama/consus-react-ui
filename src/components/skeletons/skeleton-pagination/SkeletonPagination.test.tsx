import {SkeletonPagination} from "./SkeletonPagination.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonPagination />', () => {
    it('renders <SkeletonPagination /> successfully', () => {
        const {getByTestId} = render(<SkeletonPagination data-testid={'skeleton-pagination'}/>)
        expect(getByTestId('skeleton-pagination')).toBeInTheDocument();
    });
});
