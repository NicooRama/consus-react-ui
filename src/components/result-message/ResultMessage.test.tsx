import {ResultMessage} from "./ResultMessage.tsx";
import {render} from "../../../test/test.utils.tsx";

describe('<ResultMessage />', () => {
    it('renders <ResultMessage /> successfully', () => {
        const {getByTestId} = render(<ResultMessage data-testid={'result-message'} message={'Message'} title={'Title'}/>)
        expect(getByTestId('result-message')).toBeInTheDocument();
    });
});
