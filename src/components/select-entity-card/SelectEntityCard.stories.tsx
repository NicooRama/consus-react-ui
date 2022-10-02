import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SelectEntityCard, SelectEntityCardProps} from './SelectEntityCard';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'SelectEntityCard',
    component: SelectEntityCard,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof SelectEntityCard>;

const Template: ComponentStory<typeof SelectEntityCard> = (args: SelectEntityCardProps) => {
    const theme = useTheme();
    return <SelectEntityCard {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    text: 'Selects an entity'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
