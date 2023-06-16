import {SkeletonRadioButtonGroup} from "./SkeletonRadioButtonGroup.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<SkeletonRadioButtonGroup />', () => {
    it('renders <SkeletonRadioButtonGroup /> successfully', () => {
        const {getByTestId} = render(<SkeletonRadioButtonGroup data-testid={'skeleton-radio-button-group'}/>)
        expect(getByTestId('skeleton-radio-button-group')).toBeInTheDocument();
    });
});
