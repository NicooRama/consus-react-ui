import React from 'react';
import {renderWithTheme} from "../test.utils";
import {Select} from "./Select";
import {screen} from '@testing-library/react';

describe('<Select />', () => {
    it('renders select with strings successfully', () => {
        renderWithTheme(<Select items={["Item 1", "Item 2", "Item 3"]} />);
        const button = screen.getByRole('button');
        button.click();
        const itemDiv = screen.getByTestId('option-0');
        expect(itemDiv).toBeInTheDocument();
    })

    it('passing a selected string item select that item successfully', () => {
        renderWithTheme(<Select items={["Item 1", "Item 2", "Item 3"]} selected={"Item 1"} />);
        const item = screen.getByText("Item 1");
        expect(item).toBeInTheDocument();
    })

    it('renders select with objects successfully', () => {
        const item = {description: "Hello world"};
        renderWithTheme(<Select items={[item]} render={'description'} />)
        const button = screen.getByRole('button');
        button.click();
        const itemDiv = screen.getByTestId('option-0');
        expect(itemDiv).toBeInTheDocument();
    })

    it('passing a selected object item select that item successfully', () => {
        const items = [{description: "Item 1"}, {description: "Item 2"}, {description: "Item 3"}];
        renderWithTheme(<Select items={items} render={'description'} selected={items[0]} />)
        const itemOption = screen.getByText("Item 1");
        expect(itemOption).toBeInTheDocument();
    })

    it('renders select using component items successfully', () => {
        const item = {description: "Hello world"};
        renderWithTheme(<Select items={[item]} render={(item) => <div>{item.description}</div>} />)
        const button = screen.getByRole('button');
        button.click();
        const itemDiv = screen.getByTestId('option-0');
        expect(itemDiv).toBeInTheDocument();
    })

    it('passing a selected component item select that item successfully', () => {
        const items = [{description: "Item 1"}, {description: "Item 2"}, {description: "Item 3"}];
        renderWithTheme(<Select items={items} render={(item) => <div>{item.description}</div>} selected={items[0]} />)
        const itemOption = screen.getByText("Item 1");
        expect(itemOption).toBeInTheDocument();
    })

    it('renders placeholder successfully', () => {
        renderWithTheme(<Select items={[]} placeholder={'Placeholder'} />);
        const placeholder = screen.getByText('Placeholder');
        expect(placeholder).toBeInTheDocument();
    })

    it('dosen\'t click in select not shows the options successfully', () => {
        renderWithTheme(<Select items={["Item 1", "Item 2"]} />);
        const options = screen.queryByTestId('select-options');
        expect(options).not.toBeInTheDocument();
    })

    it('click in select shows the options successfully', () => {
        renderWithTheme(<Select items={["Item 1", "Item 2"]} />);
        const button = screen.getByRole('button');
        button.click();
        const options = screen.getByTestId('select-options');
        expect(options).toBeInTheDocument();
    })

    it('on item click returns the item and hide the options successfully', () => {
        const onChange = jest.fn();
        renderWithTheme(<Select items={["Item 1", "Item 2"]} onChange={onChange} />);
        const button = screen.getByRole('button');
        button.click();
        const buttonItem = screen.getByTestId('option-0');
        buttonItem.click();
        const options = screen.queryByTestId('select-options');
        expect(onChange).toBeCalledWith("Item 1");
        expect(options).not.toBeInTheDocument();
    })

    it('on click returns if options are open', () => {
        const onClick = jest.fn();
        renderWithTheme(<Select items={["Item 1", "Item 2"]} onClick={onClick} />);
        const button = screen.getByRole('button');
        button.click();
        expect(onClick).toBeCalledWith(true);
    })

    it('renders pretext successfully', () => {
        const items = [{description: "Item 1"}, {description: "Item 2"}, {description: "Item 3"}];
        renderWithTheme(<Select items={items} render={'description'} selected={items[0]} pretext={'Selected: '} />)
        const pretext = screen.getByText(/Selected*/);
        expect(pretext).toBeInTheDocument();
    })
})
