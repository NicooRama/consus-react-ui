import {DroppablePanel} from "./DroppablePanel.tsx";
import {render} from "../../../../test/test.utils.tsx";

describe('<DroppablePanel />', () => {
    it('renders <DroppablePanel /> successfully', () => {
        const {getByTestId} = render(<DroppablePanel data-testid={'droppable-panel'} onDrop={() => {}}>Droppable panel</DroppablePanel>)
        expect(getByTestId('droppable-panel')).toBeInTheDocument();
    });
});
