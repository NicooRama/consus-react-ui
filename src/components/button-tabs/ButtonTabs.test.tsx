import {renderWithTheme} from "../test.utils";
import {ButtonTabs} from "./ButtonTabs";
import {screen} from "@testing-library/react";

describe('<ButtonTabs />', () => {
    it('renders <ButtonTabs /> with string items successfully', () => {
        renderWithTheme(<ButtonTabs items={["Tab 1", "Tab 2"]} onClick={jest.fn()}/>)
    })

    it('renders <ButtonTabs /> with object items successfully', () => {
        const items = [
            {
                value: "tab1",
                description: "Tab 1"
            },
            {
                value: "tab2",
                description: "Tab 2"
            },
        ]
        renderWithTheme(<ButtonTabs items={items} onClick={jest.fn()} render={'description'}/>)
    })

    it('handle onClick successfully', () => {
        const onClick = jest.fn();
        renderWithTheme(<ButtonTabs items={["Tab 1", "Tab 2"]} onClick={onClick}/>)
        const buttons = screen.getAllByRole('button');
        buttons[1].click();
        expect(onClick).toBeCalledWith("Tab 2");
    })

    it('set active class on string selected item', () => {
        renderWithTheme(<ButtonTabs items={["Tab 1", "Tab 2"]} selected={"Tab 2"} onClick={jest.fn()}/>)
        const buttons = screen.getAllByRole('button');
        expect(buttons[1]).toHaveClass("active");
    })

    it('set active class on object selected item', () => {
        const items = [
            {
                value: "tab1",
                description: "Tab 1"
            },
            {
                value: "tab2",
                description: "Tab 2"
            },
        ]
        renderWithTheme(<ButtonTabs items={items} selected={items[1]} onClick={jest.fn()} render={'description'}/>)
        const buttons = screen.getAllByRole('button');
        expect(buttons[1]).toHaveClass("active");
    })
})
