import {Icon} from "./Icon.tsx";
import {render} from "../../../test/test.utils.tsx";
import {icons} from "./icons.ts";

describe('<Icon />', () => {
    it('renders <Icon /> successfully', () => {
        const {getByTestId} = render(<Icon data-testid={'icon'} icon={icons.check}/>)
        expect(getByTestId('icon')).toBeInTheDocument();
    });
});
