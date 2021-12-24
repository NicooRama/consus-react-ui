import React from 'react'
import {MemoryRouter} from 'react-router-dom'
import {renderWithTheme} from "../test.utils";
import {Header} from "./Header";
import {screen} from "@testing-library/react";

describe('<Header />', () => {
    it('renders Header successfully', () => {
        renderWithTheme(
            <MemoryRouter initialEntries={["/my/initial/route"]}>
                <Header appName={'Test app'}
                        centerButtons={[{label: 'Home', link: '/'}]}
                        rightButtons={[{label: 'Login', link: '/login'}]}
                />
            </MemoryRouter>,
        );
        expect(screen.getByText(/Test app/i)).toBeInTheDocument()
        expect(screen.getByText(/Home/i)).toBeInTheDocument()
        expect(screen.getByText(/Login/i)).toBeInTheDocument()
    })
})
