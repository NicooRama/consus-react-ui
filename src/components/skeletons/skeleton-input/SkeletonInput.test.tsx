import {SkeletonInput} from "./SkeletonInput.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonInput />', () => {
    it('renders <SkeletonInput /> successfully', () => {
        const {getByTestId} = render(<SkeletonInput data-testid={'skeleton-input'}/>)
        expect(getByTestId('skeleton-input')).toBeInTheDocument();
    });
});
