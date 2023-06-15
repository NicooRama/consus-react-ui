import {render as testingLibraryRender} from '@testing-library/react';
import {theme} from "../src/utils/theme";
import {ThemeProvider} from "styled-components";

const TestThemeProvider = ({children}: any) =>
    <ThemeProvider theme={theme}>
        {children}
    </ThemeProvider>

export const render = (component: any, options = {}) => {
    return testingLibraryRender(component, {wrapper: TestThemeProvider, ...options})
}
