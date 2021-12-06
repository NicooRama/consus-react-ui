import {render, screen} from '@testing-library/react';
import {List} from "./List";
import {renderWithTheme} from "../test.utils";

describe('<List />', () => {
    it('renders string items successfully', () => {
        renderWithTheme(<List items={["Hello world"]} />)
        const listItem = screen.getByRole('listitem')
        expect(listItem).toBeInTheDocument();
    })

    it('renders object items successfully', () => {
        const item = {description: "Hello world"};
        renderWithTheme(<List items={[item]} render={'description'} />)
        const listItem = screen.getByRole('listitem')
        const textItem = screen.getByText(item.description);
        expect(listItem).toBeInTheDocument();
        expect(textItem).toBeInTheDocument();
    })

    it('renders component successfully', () => {
        const item = {description: "Hello world"};
        renderWithTheme(<List items={[item]} render={(item) => <div>{item.description}</div>} />)
        const listItem = screen.getByRole('listitem')
        const textItem = screen.getByText(item.description);
        expect(listItem).toBeInTheDocument();
        expect(textItem).toBeInTheDocument();
    })

    it('renders empty message because items have length equals 0 successfully', () => {
        const emptyMessage = 'Not elements in list';
        renderWithTheme(<List items={[]} emptyMessage={emptyMessage}/>)
        const emptyMessageElement = screen.getByText(emptyMessage);
        expect(emptyMessageElement).toBeInTheDocument();
    })

    it('renders empty message function because items have length equals 0 successfully', () => {
        const emptyMessage = 'Not elements in list';
        const emptyMessageFunc = jest.fn().mockReturnValue(emptyMessage);

        renderWithTheme(<List items={[]} emptyMessage={emptyMessageFunc}/>)
        const emptyMessageElement = screen.getByText(emptyMessage);

        expect(emptyMessageFunc).toHaveBeenCalled();
        expect(emptyMessageElement).toBeInTheDocument();
    })

    it('set itemSpacing class correctly', () => {
        renderWithTheme(<List items={["Hello world"]} itemSpacing={'lg'} />)
        const list = screen.getByRole('list');
        expect(list).toHaveClass('lg')
    })

    it('handles item click successfully', () => {
        const onClick = jest.fn();
        const item = "Hello world";
        renderWithTheme(<List items={[item]} itemSpacing={'lg'} onClick={onClick} />)
        const button = screen.getByRole('button');
        button.click();
        expect(onClick).toBeCalledWith(item);
    })

    it('rendered component recives active flag successfully', () => {
        const item = {description: "Hello world"};
        const render: any = jest.fn((item, active) => <div>{item.description}</div>);
        renderWithTheme(<List items={[item]} render={render} />)
        expect(render).toBeCalledWith(item, false);
    })
})
