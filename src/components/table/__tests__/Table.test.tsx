import { Table } from "../Table";
import {render} from "../../../../test/test.utils";
import { dataExamples } from "../../Table/data.examples";
import { columnExamples } from "../../Table/column.examples";

describe('<Table />', () => {
    it('renders <Table /> successfully', () => {
        const {getByTestId} = render(<Table data-testid={'table'} messages={{
        }} data={dataExamples} columns={columnExamples}/>)
        expect(getByTestId('table')).toBeInTheDocument();
    });
});
