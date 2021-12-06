import {Icon} from './Icon';
import {icons} from "./icons";
import {renderWithTheme} from "../test.utils";

describe('<Icon />', () => {
    it('renders successfully', () => {
        renderWithTheme(<Icon icon={icons.check} />)
    })
})
