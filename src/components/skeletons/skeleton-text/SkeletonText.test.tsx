import {SkeletonText} from "./SkeletonText.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonText />', () => {
    it('renders <SkeletonText /> successfully', () => {
        const {getByTestId} = render(<SkeletonText data-testid={'skeleton-text'}/>)
        expect(getByTestId('skeleton-text')).toBeInTheDocument();
    });
});
