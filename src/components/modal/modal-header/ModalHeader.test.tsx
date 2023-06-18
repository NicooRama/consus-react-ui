import {ModalHeader} from "./ModalHeader.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<ModalHeader />', () => {
    it('renders <ModalHeader /> successfully', () => {
        const {getByTestId} = render(<ModalHeader data-testid={'modal-header'} onClose={() => {}}>Header</ModalHeader>)
        expect(getByTestId('modal-header')).toBeInTheDocument();
    });
});
