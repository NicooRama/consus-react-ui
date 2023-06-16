import {SkeletonButton} from "./SkeletonButton.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonButton />', () => {
    it('renders <SkeletonButton /> successfully', () => {
        const {getByTestId} = render(<SkeletonButton data-testid={'skeleton-button'} width={'150px'}/>)
        expect(getByTestId('skeleton-button')).toBeInTheDocument();
    });
});
