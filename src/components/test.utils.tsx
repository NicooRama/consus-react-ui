import {ThemeProvider} from "@emotion/react";
import { render } from '@testing-library/react';
import {ConsusTheme} from "../styles/theme.interface";
import React, {Component, ReactElement} from 'react';

export const testTheme: ConsusTheme = {
    colors: {
        strong: "#ff5e00",
        primary: "#ff9500",
        secondary: "#ffa200",
        error: '#ec2900',
        warn: '#ff8d00',
        text: "#000",
        textButton: "#000",
        secondaryTextButton: "#000",
        calendarText: "#000",

        typographic: {
            solid: "#000",
            fade: "#818181",
        },

        inputs: {
            placeholder: '#BDBDBD',
            border: '#BDBDBD',
            disabled: '#F2F2F2'
        },

        scrollbar: '#828282',
        disabled: '#BDBDBD',
        border: '#E0E0E0',
        boxShadow: '#ced4da'
    },
    font: {
        size: {
            sm: 16,
            md: 20,
            lg: 24,
        }
    },
    boxShadow: `0px 2px 5px #ced4da`,
    transitionDuration: '1s',
    border: `1px solid #E0E0E0`,
    borderRadius: 4,
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 20,
    }
}


const TestThemeProvider = ({children}: {children: ReactElement}): ReactElement =>
    <ThemeProvider theme={testTheme}>
        {children}
    </ThemeProvider>


export const renderWithTheme = (component: ReactElement, options: object = {}) => {
    return render(component, {wrapper: TestThemeProvider, ...options})
}
