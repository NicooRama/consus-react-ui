import {ProgressBar} from "./ProgressBar.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<ProgressBar />', () => {
    it('renders <ProgressBar /> successfully', () => {
        const {getByTestId} = render(<ProgressBar data-testid={'progress-bar'} color={'primary.normal'} completed={50}/>)
        expect(getByTestId('progress-bar')).toBeInTheDocument();
    });
});
