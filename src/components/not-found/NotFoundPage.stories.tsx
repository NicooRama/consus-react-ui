import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {NotFoundPage} from './NotFoundPage';
import {useTheme} from '@emotion/react';
import {NotFoundProps} from "./NotFound";
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'NotFoundPage',
    component: NotFoundPage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof NotFoundPage>;

const Template: ComponentStory<typeof NotFoundPage> = (args: NotFoundProps) => {
    const theme = useTheme();
    return <NotFoundPage {...parseArgs(args)} theme={theme}/>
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
