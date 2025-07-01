import { Table } from "../Table";
import {render} from "@test/test.utils";

describe('<Table />', () => {
    it('renders <Table /> successfully', () => {
        const {getByTestId} = render(<Table data-testid={'table'}/>)
        expect(getByTestId('table')).toBeInTheDocument();
    });
});
