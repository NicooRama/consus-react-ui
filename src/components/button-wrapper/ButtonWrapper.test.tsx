import React from 'react';
import {render, screen} from '@testing-library/react';
import {ButtonWrapper} from "./ButtonWrapper";

describe('<ButtonWrapper />', () => {
    test('onClick fire event successfully', () => {
        const handleClick = jest.fn();
        render(<ButtonWrapper onClick={handleClick}>foo</ButtonWrapper>);
        const button = screen.getByRole('button');
        button.click();
        expect(handleClick).toHaveBeenCalled();
    });

    test('text render successfully', () => {
        render(<ButtonWrapper onClick={() => {}}>Hello world</ButtonWrapper>)
        const text = screen.getByText('Hello world');
        expect(text).toBeInTheDocument();
    })

    test('add inherit class when inherit flag is setted true', () => {
        render(<ButtonWrapper onClick={() => {}} inherit>Hello world</ButtonWrapper>)
        const button = screen.getByRole('button');
        expect(button).toHaveClass('inherit');
    })
})
