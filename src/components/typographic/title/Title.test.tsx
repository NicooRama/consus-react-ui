import React from 'react';
import {Title} from './Title';
import {renderWithTheme} from "../../test.utils";

describe('<Title />', () => {
    it('renders Title component successfully', () => {
        renderWithTheme(<Title>I'm a Title</Title>)
    })
})
