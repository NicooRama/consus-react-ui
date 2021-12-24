import {render, screen} from '@testing-library/react';
import {InteractiveButton} from './InteractiveButton';
import {renderWithTheme} from "../test.utils";
import {faCoffee} from "@fortawesome/free-solid-svg-icons";
import React from "react";

describe('<InteractiveButton />', () => {
    it('renders InteractiveButton successfully', () => {
        renderWithTheme(<InteractiveButton onClick={jest.fn()} icon={faCoffee} />)
        const button = screen.getByRole('button');
        expect(button).toBeInTheDocument();
    })

    it('set on-corner class when onCorner flag is setted true', () => {
        renderWithTheme(<InteractiveButton onClick={jest.fn()} icon={faCoffee} onCorner={true} />)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('on-corner')
    })

    test('onClick fire event successfully', () => {
        const handleClick = jest.fn();
        renderWithTheme(<InteractiveButton onClick={handleClick} icon={faCoffee} />)
        const button = screen.getByRole('button');
        button.click();
        expect(handleClick).toHaveBeenCalled();
    });
})
