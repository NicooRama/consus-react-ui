import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import {Button} from "./Button";
import {renderWithTheme, testTheme} from "../test.utils";
import userEvent from '@testing-library/user-event';

describe('<Button />', () => {
    test('onClick fire event successfully', () => {
        const handleClick = jest.fn();
        renderWithTheme(<Button onClick={handleClick}>foo</Button>);
        const button = screen.getByRole('button');
        button.click();
        expect(handleClick).toHaveBeenCalled();
    });

    test('onClick not fires event because button is disabled', () => {
        const handleClick = jest.fn();
        renderWithTheme(<Button onClick={handleClick} disabled={true}>foo</Button>);
        const button = screen.getByRole('button');
        button.click();
        expect(handleClick).not.toHaveBeenCalled();
    });

    test('text render successfully', () => {
        renderWithTheme(<Button onClick={() => {}}>Hello world</Button>)
        const text = screen.getByText('Hello world');
        expect(text).toBeInTheDocument();
    })

    test('set active class when active flag is setted true', () => {
        renderWithTheme(<Button onClick={() => {}} active={true}>Hello world </Button>)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('active')
    })
})
