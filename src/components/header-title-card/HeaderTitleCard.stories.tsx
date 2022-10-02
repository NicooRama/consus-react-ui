import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {HeaderTitleCard, HeaderTitleCardProps} from './HeaderTitleCard';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'HeaderTitleCard',
    component: HeaderTitleCard,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof HeaderTitleCard>;

const Template: ComponentStory<typeof HeaderTitleCard> = (args: HeaderTitleCardProps) => {
    const theme = useTheme();
    return <HeaderTitleCard {...parseArgs(args)} theme={theme}/>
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
