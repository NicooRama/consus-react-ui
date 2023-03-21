import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ErrorPage, ErrorPageProps} from './ErrorPage';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'ErrorPage',
    component: ErrorPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ErrorPage>;

const Template: ComponentStory<typeof ErrorPage> = (args: ErrorPageProps) => {
    const theme = useTheme();
    return <ErrorPage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
