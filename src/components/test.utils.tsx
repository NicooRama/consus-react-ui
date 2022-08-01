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
        tag: "#606060",
        text: "#000",
        textButton: "white",
        calendarText: "#000",

        gray: {
            g100: '',
            g200: '',
            g300: '',
            g400: '',
            g500: '',
            g600: '',
            g700: '',
            g800: '',
            g900: '',
        },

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
            md: 18,
            lg: 20,
            xlg: 24,
            xxlg: 32,
            xxxlg: 48,
        },
        weight: {
            bold: 700,
            semiBold: 600,
            regular: 400,
            light: 300,
        }
    },
    boxShadow: `0px 2px 5px #ced4da`,
    transitionDuration: '1s',
    border: `1px solid #E0E0E0`,
    borderRadius: 4,
    spacing: {
        xs: 4,
        xxs: 8,
        sm: 12,
        md: 16,
        lg: 24,
        xlg: 32,
        x1: 48,
        x2: 64,
        x3: 96,
        x4: 128,
    }
}


const TestThemeProvider = ({children}: { children: ReactElement }): ReactElement =>
    <ThemeProvider theme={testTheme}>
        {children}
    </ThemeProvider>


export const renderWithTheme = (component: ReactElement, options: object = {}) => {
    return render(component, {wrapper: TestThemeProvider, ...options})
}
