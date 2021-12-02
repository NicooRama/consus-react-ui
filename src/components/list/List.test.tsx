import {render, screen} from '@testing-library/react';
import {List} from "./List";

describe('<List />', () => {
    it('renders string items successfully', () => {
        render(<List items={["Hello world"]} />)
        const listItem = screen.getByRole('listitem')
        expect(listItem).toBeInTheDocument();
    })

    it('renders object items successfully', () => {
        const item = {description: "Hello world"};
        render(<List items={[item]} render={'description'} />)
        const listItem = screen.getByRole('listitem')
        const textItem = screen.getByText(item.description);
        expect(listItem).toBeInTheDocument();
        expect(textItem).toBeInTheDocument();
    })

    it('renders empty message because items have length equals 0 successfully', () => {
        const emptyMessage = 'Not elements in list';
        render(<List items={[]} emptyMessage={emptyMessage}/>)
        const emptyMessageElement = screen.getByText(emptyMessage);
        expect(emptyMessageElement).toBeInTheDocument();
    })

    it('renders empty message function because items have length equals 0 successfully', () => {
        const emptyMessage = 'Not elements in list';
        const emptyMessageFunc = jest.fn().mockReturnValue(emptyMessage);

        render(<List items={[]} emptyMessage={emptyMessageFunc}/>)
        const emptyMessageElement = screen.getByText(emptyMessage);

        expect(emptyMessageFunc).toHaveBeenCalled();
        expect(emptyMessageElement).toBeInTheDocument();
    })
})
