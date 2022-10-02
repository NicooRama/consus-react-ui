import {render, screen} from '@testing-library/react';
import {IconButton} from './IconButton';
import {renderWithTheme} from "../test.utils";
import { faCoffee } from '@fortawesome/free-solid-svg-icons'
import React from "react";

describe('<IconButton />', () => {
    it('renders IconButton successfully', () => {
        renderWithTheme(<IconButton onClick={jest.fn()} icon={faCoffee} />)
    })

    test('onClick fire event successfully', () => {
        const handleClick = jest.fn();
        renderWithTheme(<IconButton onClick={handleClick} icon={faCoffee} />)
        const button = screen.getByRole('button');
        button.click();
        expect(handleClick).toHaveBeenCalled();
    });

    it('set mini class when mini flag is setted true', () => {
        renderWithTheme(<IconButton onClick={jest.fn()} mini icon={faCoffee} />)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('mini')
    })

    it('set circle class when circle flag is setted true', () => {
        renderWithTheme(<IconButton onClick={jest.fn()} circle icon={faCoffee} />)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('circle')
    })

    it('set with-children class when the button has children', () => {
        renderWithTheme(<IconButton onClick={jest.fn()} circle icon={faCoffee}>Cafe</IconButton>)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('with-children')
    })

    it('set reversed class when the button has variant "secondary"', () => {
        renderWithTheme(<IconButton onClick={jest.fn()} variant={'secondary'} icon={faCoffee}>Cafe</IconButton>)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('secondary')
    })

    it('doesn\'t have with-children class because doen\'t have a children', () => {
        renderWithTheme(<IconButton onClick={jest.fn()} circle icon={faCoffee} />)
        const button = screen.getByRole('button')
        expect(button).not.toHaveClass('with-children')
    })
})
