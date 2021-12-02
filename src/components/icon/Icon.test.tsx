import {render} from '@testing-library/react';
import {Icon} from './Icon';
import {icons} from "./icons";

describe('<Icon />', () => {
    it('renders successfully', () => {
        render(<Icon icon={icons.check} />)
    })
})
