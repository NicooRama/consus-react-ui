import {RichInputControlButton} from "./RichInputControlButton.tsx";
import {render} from "../../../../../test/test.utils.tsx";
import {icons} from "../../../icon/icons.ts";

describe('<RichInputControlButton />', () => {
    it('renders <RichInputControlButton /> successfully', () => {
        const {getByTestId} = render(<RichInputControlButton data-testid={'rich-input-control-button'} active={false} icon={icons.h5} label={'H5'} onMouseDown={() => {}}/>)
        expect(getByTestId('rich-input-control-button')).toBeInTheDocument();
    });
});
