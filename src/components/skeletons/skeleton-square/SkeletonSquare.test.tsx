import {SkeletonSquare} from "./SkeletonSquare.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonSquare />', () => {
    it('renders <SkeletonSquare /> successfully', () => {
        const {getByTestId} = render(<SkeletonSquare data-testid={'skeleton-square'} width={'140px'} height={'140px'}/>)
        expect(getByTestId('skeleton-square')).toBeInTheDocument();
    });
});
