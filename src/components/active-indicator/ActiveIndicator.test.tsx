import React from 'react';
import {screen} from '@testing-library/react';
import {ActiveIndicator} from './ActiveIndicator';
import {renderWithTheme} from "../test.utils";

describe('<ActiveIndicator />', () => {
    test('set active class when active flag is setted true', () => {
        renderWithTheme(<ActiveIndicator active={true} />)
        const button = screen.getByTestId('active-indicator-test')
        expect(button).toHaveClass('active')
    })
})
