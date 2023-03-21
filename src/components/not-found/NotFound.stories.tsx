import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {NotFound, NotFoundProps} from './NotFound';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'NotFound',
    component: NotFound,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof NotFound>;

const Template: ComponentStory<typeof NotFound> = (args: NotFoundProps) => {
    const theme = useTheme();
    return <NotFound {...parseArgs(args)} theme={theme}/>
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
