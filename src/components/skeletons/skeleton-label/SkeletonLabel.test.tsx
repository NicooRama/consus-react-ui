import {SkeletonLabel} from "./SkeletonLabel.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonLabel />', () => {
    it('renders <SkeletonLabel /> successfully', () => {
        const {getByTestId} = render(<SkeletonLabel data-testid={'skeleton-label'}/>)
        expect(getByTestId('skeleton-label')).toBeInTheDocument();
    });
});
