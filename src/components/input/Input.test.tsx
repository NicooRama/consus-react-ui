import {Input} from "./Input.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<Input />', () => {
    it('renders <Input /> successfully', () => {
        const {getByTestId} = render(<Input data-testid={'input'}/>)
        expect(getByTestId('input')).toBeInTheDocument();
    });
});
    