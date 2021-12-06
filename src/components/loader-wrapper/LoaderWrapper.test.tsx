import React from 'react';

import {renderWithTheme} from "../test.utils";
import { LoaderWrapper } from "./LoaderWrapper";

describe('<LoaderWrapper />', () => {
    it('renders Loader successfully', () => {
        renderWithTheme(<LoaderWrapper loading={true}>I'm a loading content</LoaderWrapper>)
    })
})
