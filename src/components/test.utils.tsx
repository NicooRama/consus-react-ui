import {ThemeProvider} from "@emotion/react";
import {render} from '@testing-library/react';
// TODO: por alguna razon rompen los test
// import {ConsusTheme} from "../styles/theme.interface";
import React, {Component, ReactElement} from 'react';

export const testTheme: any = {
    colors: {
        strong: "#ff5e00",
        primary: "#ff9500",
        secondary: "#ffa200",
        error: '#ec2900',
        warn: '#ff8d00',
        success: '#51a351',
        info: '#2f96b4',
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
            disabled: '#F2F2F2',
        },

        scrollbar: '#828282',
        disabled: '#BDBDBD',
        border: '#E0E0E0',
        boxShadow: '#ced4da'
    },
    inputs: {
        borderRadius: 4,
    },
    font: {
        size: {
            xxs: 12,
            xs: 14,
            sm: 16,
            md: 20,
            lg: 24,
        }
    },
    typographic: {
        body: {
            xs: 8,
            sm: 12,
            md: 14,
            lg: 16
        },
        subtitle: {
            xs: 16,
            sm: 18,
            md: 20,
            lg: 24
        },
        title: {
            xs: 20,
            sm: 24,
            md: 36,
            lg: 48
        }
    },
    boxShadow: `0px 2px 5px #ced4da`,
    transitionDuration: '1s',
    border: `1px solid #E0E0E0`,
    borderRadius: 4,
    spacing: {
        xxxs: 2,
        xxs: 4,
        xs: 8,
        sm: 12,
        md: 16,
        lg: 20,
    }
}


const TestThemeProvider = ({children}: { children: ReactElement }): ReactElement =>
    <ThemeProvider theme={testTheme}>
        {children}
    </ThemeProvider>


export const renderWithTheme = (component: ReactElement, options: object = {}) => {
    return render(component, {wrapper: TestThemeProvider, ...options})
}
