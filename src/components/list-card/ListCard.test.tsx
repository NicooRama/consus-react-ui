import {renderWithTheme} from "../test.utils";
import {ListCard} from "./ListCard";
import {screen} from '@testing-library/react';

describe('<ListCard />', () => {
    it('renders ListCard successfully', () => {
        renderWithTheme(<ListCard>I'm a card</ListCard>);
    })

    it('handles onClick successfully', () => {
        const handleClick = jest.fn();
        renderWithTheme(<ListCard onClick={handleClick}>I'm a card</ListCard>);
        const button = screen.getByRole('button');
        button.click();
        expect(handleClick).toBeCalled();
    })

    it('handles active state successfully', () => {
        renderWithTheme(<ListCard active={true}>I'm a card</ListCard>);
        const activeIndicator = screen.getByTestId('active-indicator-test');
        expect(activeIndicator).toHaveClass('active');
    })

    it('set clickeable class when an onClick function is passed', () => {
        renderWithTheme(<ListCard onClick={jest.fn()}>I'm a card</ListCard>);
        const card = screen.getByTestId('card');
        expect(card).toHaveClass('clickeable');
    })
})
