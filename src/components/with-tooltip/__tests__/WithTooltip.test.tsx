import {WithTooltip} from "../WithTooltip";
import {render} from "@test/test.utils";

describe('<WithTooltip />', () => {
    it('renders <WithTooltip /> successfully', () => {
        const {getByTestId} = render(<WithTooltip tooltipId={'foo'} content={'I\'m a tooltip'}>
            <div data-testid={'with-tooltip'}>
                Content
            </div>
        </WithTooltip>)
        expect(getByTestId('with-tooltip')).toBeInTheDocument();
    });
});
