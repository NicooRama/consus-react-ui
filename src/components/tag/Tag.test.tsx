import {Tag} from './Tag';
import {renderWithTheme} from "../test.utils";
import {ListCard} from "../list-card/ListCard";
import {screen} from "@testing-library/react";

describe('<Tag />', () => {
    it('renders Tag correctly', () => {
        renderWithTheme(<Tag onClick={jest.fn()}>I'm a Tag</Tag>)
    })

    it('set active class when an active is setted true', () => {
        renderWithTheme(<Tag onClick={jest.fn()} active>I'm a Tag</Tag>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('active');
    })

    it('set clickeable class when an onClick function is passed', () => {
        renderWithTheme(<Tag onClick={jest.fn()}>I'm a Tag</Tag>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass('clickeable');
    })

})
