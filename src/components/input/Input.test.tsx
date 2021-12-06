import {renderWithTheme} from "../test.utils";
import {fireEvent, screen} from '@testing-library/react';
import {Input} from "./Input";

describe('Input', () => {
    it('renders input correctly', () => {
        renderWithTheme(<Input onTextChange={() => {}} />)
        const input = screen.getByRole('textbox');
        expect(input).toBeInTheDocument();
    })

    it('renders input with initial value correctly', () => {
        renderWithTheme(<Input onTextChange={() => {}} value={'foo'} />)
        const input: any = screen.getByRole('textbox');
        expect(input.value).toBe('foo');
    })

    it('handles onFocus correctly', () => {
        const onFocus = jest.fn();
        renderWithTheme(<Input onTextChange={jest.fn()} onFocus={onFocus} />)
        const input:any = screen.getByRole('textbox');
        fireEvent.focus(input)
        expect(onFocus).toBeCalled();
    })

    it('handles onChangeText correctly', ()=> {
        const onTextChange = jest.fn();
        renderWithTheme(<Input onTextChange={onTextChange} />)
        const input:any = screen.getByRole('textbox');
        fireEvent.change(input, {target: {value: 'foo'}})
        expect(onTextChange).toBeCalledWith('foo');
        expect(input.value).toBe('foo')
    })

    it('handles onChange correctly', () => {
        const onChange = jest.fn();
        renderWithTheme(<Input onChange={onChange} />)
        const input:any = screen.getByRole('textbox');
        fireEvent.change(input, {target: {value: 'foo'}})
        expect(onChange).toBeCalled();
        expect(input.value).toBe('foo')
    })
})
