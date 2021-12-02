import React from 'react';
import {Card} from './Card';
import {renderWithTheme} from "../test.utils";

describe('<Card />', () => {
    it('renders successfully', () => {
        renderWithTheme(<Card>foo</Card>)
    })
})
