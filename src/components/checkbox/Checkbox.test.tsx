import {screen} from '@testing-library/react';
import {Checkbox} from './Checkbox';
import {renderWithTheme} from "../test.utils";

describe('<Checkbox />', () => {
    test('renders check icon because checked property setted', () => {
        renderWithTheme(<Checkbox checked={true}/>)
        const icon = screen.getByTestId('check-icon');
        expect(icon).toBeInTheDocument();
    })

    test('not renders check icon because checked property is not setted', () => {
        renderWithTheme(<Checkbox checked={false}/>)
        const icon = screen.queryByTestId('check-icon');
        expect(icon).not.toBeInTheDocument();
    })

    test('not renders check icon because props change to checked false', () => {
        // rerender sirve para renderizar de nuevo un componente pero con distintas props
        const {rerender} = renderWithTheme(<Checkbox checked={true}/>)
        rerender(<Checkbox checked={false}/>)
        const icon = screen.queryByTestId('check-icon');
        expect(icon).not.toBeInTheDocument();
    })

    test('set class name disabled because disabled flag is setted', () => {
        renderWithTheme(<Checkbox checked={true} disabled={true}/>)
        const checkbox = screen.getByTestId('checkbox');
        expect(checkbox).toHaveClass('disabled')
    })

    test('set class name checked because checked is setted', () => {
        renderWithTheme(<Checkbox checked={true}/>)
        const checkbox = screen.getByTestId('checkbox');
        expect(checkbox).toHaveClass('checked')
    })

    test('set class name have-children because checkbox have-children', () => {
        renderWithTheme(<Checkbox checked={true}>Check me</Checkbox>)
        const checkbox = screen.getByTestId('checkbox');
        expect(checkbox).toHaveClass('checked')
    })

    test('call onChange function when checkbox state change to checked', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={false} onChange={onChange}>Check me</Checkbox>)
        const button = screen.getByRole('button');
        button.click();
        expect(onChange).toBeCalledWith(true);
    })

    test('call onChange function when checkbox state change to not checked', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={true} onChange={onChange}>Check me</Checkbox>)
        const button = screen.getByRole('button');
        button.click();
        expect(onChange).toBeCalledWith(false);
    })

    test('not call onChange function because check is disabled', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={true} disabled={true} onChange={onChange}>Check me</Checkbox>)
        const button = screen.getByRole('button');
        button.click();
        expect(onChange).not.toBeCalled();
    })

    test('click on label doesn\'t have effect because handleLabelClick prop is not setted', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={true} handleLabelClick={false} onChange={onChange}>Check me</Checkbox>)
        const label = screen.getByTestId('check-label');
        label.click();
        expect(onChange).not.toBeCalled();
    })

    test('click on label have effect because handleLabelClick prop is setted', () => {
        const onChange = jest.fn();
        renderWithTheme(<Checkbox checked={true} handleLabelClick={true} onChange={onChange}>Check me</Checkbox>)
        const label = screen.getByTestId('check-label');
        label.click();
        expect(onChange).toBeCalled();
    })
})
