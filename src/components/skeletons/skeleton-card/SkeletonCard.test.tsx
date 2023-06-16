import {SkeletonCard} from "./SkeletonCard.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonCard />', () => {
    it('renders <SkeletonCard /> successfully', () => {
        const {getByTestId} = render(<SkeletonCard data-testid={'skeleton-card'}/>)
        expect(getByTestId('skeleton-card')).toBeInTheDocument();
    });
});
