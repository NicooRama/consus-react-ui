import { TableCellHeader } from "../TableCellHeader";
import {render} from "../../../../../test/test.utils";


describe('<TableCellHeader />', () => {
    it('renders <TableCellHeader /> successfully', () => {
        const {getByTestId} = render(<TableCellHeader data-testid={'table-cell-header'}>
            Header
        </TableCellHeader>)
        expect(getByTestId('table-cell-header')).toBeInTheDocument();
    });
});
