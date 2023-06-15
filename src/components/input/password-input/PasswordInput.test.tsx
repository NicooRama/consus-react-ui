import {PasswordInput} from "./PasswordInput.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<PasswordInput />', () => {
    it('renders <PasswordInput /> successfully', () => {
        const {getByTestId} = render(<PasswordInput data-testid={'password-input'}/>)
        expect(getByTestId('password-input')).toBeInTheDocument();
    });
});
    