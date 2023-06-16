import {SkeletonLoader} from "./SkeletonLoader.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonLoader />', () => {
    it('renders <SkeletonLoader /> successfully', () => {
        const {getByTestId} = render(<SkeletonLoader data-testid={'skeleton-loader'} loading={true} skeleton={<div data-testid={'skeleton'}>skeleton</div>}>Content</SkeletonLoader>)
        expect(getByTestId('skeleton')).toBeInTheDocument();
    });
});
