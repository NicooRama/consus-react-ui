import {SimpleTable} from "./SimpleTable";
import {render} from "../../../test/test.utils";

describe('<SimpleTable />', () => {
    it('renders <SimpleTable /> successfully', () => {
        const {getByTestId} = render(<SimpleTable data-testid={'table'} headers={[
            {title: 'Title 1'},
            {title: 'Title 2'},
            {title: 'Title 3'},
        ]}>
            <tbody>
                <tr>
                    <td>Data 1</td>
                    <td>Data 2</td>
                    <td>Data 3</td>
                </tr>
            </tbody>
        </SimpleTable>)
        expect(getByTestId('table')).toBeInTheDocument();
    });
});
