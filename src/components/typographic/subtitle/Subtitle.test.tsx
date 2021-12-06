import React from 'react';
import {Subtitle} from './Subtitle';
import {renderWithTheme} from "../../test.utils";

describe('<Subtitle />', () => {
    it('renders Subtitle component successfully', () => {
        renderWithTheme(<Subtitle>I'm a Subtitle</Subtitle>)
    })
})
