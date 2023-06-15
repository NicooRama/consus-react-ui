import {Header} from "./Header.tsx";
import {render} from "../../../test/test.utils.tsx";
import {screen} from "@testing-library/react";
import {MemoryRouter} from 'react-router-dom'

describe('<Header />', () => {
    it('renders Header successfully', () => {
        render(
            <MemoryRouter initialEntries={["/my/initial/route"]}>
                <Header appName={'Test app'}
                        centerButtons={[{id: 'home', label: 'Home', link: '/'}]}
                        rightButtons={[{id: 'login', label: 'Login', link: '/login'}]}
                />
            </MemoryRouter>,
        );
        expect(screen.getByText(/Test app/i)).toBeInTheDocument()
        expect(screen.getByText(/Home/i)).toBeInTheDocument()
        expect(screen.getByText(/Login/i)).toBeInTheDocument()
    })
});
