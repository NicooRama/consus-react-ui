import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {NotFoundCard} from './NotFoundCard';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {NotFoundProps} from "./NotFound";

export default {
    title: 'NotFoundCard',
    component: NotFoundCard,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof NotFoundCard>;

const Template: ComponentStory<typeof NotFoundCard> = (args: NotFoundProps) => {
    const theme = useTheme();
    return <NotFoundCard {...parseArgs(args)} theme={theme}/>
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
