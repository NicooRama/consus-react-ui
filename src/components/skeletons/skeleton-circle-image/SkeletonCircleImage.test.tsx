import {SkeletonCircleImage} from "./SkeletonCircleImage.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonCircleImage />', () => {
    it('renders <SkeletonCircleImage /> successfully', () => {
        const {getByTestId} = render(<SkeletonCircleImage data-testid={'skeleton-circle-image'} size={50}/>)
        expect(getByTestId('skeleton-circle-image')).toBeInTheDocument();
    });
});
