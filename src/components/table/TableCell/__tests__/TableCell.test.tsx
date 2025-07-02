import { TableCell } from "../TableCell";
import {render} from "../../../../../test/test.utils";

describe('<TableCell />', () => {
    it('renders <TableCell /> successfully', () => {
        const {getByTestId} = render(<TableCell data-testid={'table-cell'}>
            Cell
        </TableCell>)
        expect(getByTestId('table-cell')).toBeInTheDocument();
    });
});
