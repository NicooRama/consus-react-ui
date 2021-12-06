import React from 'react';
import {Body} from './Body';
import {renderWithTheme} from "../../test.utils";

describe('<Body />', () => {
    it('renders Body component successfully', () => {
        renderWithTheme(<Body>I'm a Body</Body>)
    })
})
