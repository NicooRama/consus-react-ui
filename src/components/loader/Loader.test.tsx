import React from 'react';

import {renderWithTheme} from "../test.utils";
import { Loader } from "./Loader";

describe('<Loader />', () => {
    it('renders Loader successfully', () => {
        renderWithTheme(<Loader />)
    })
})
