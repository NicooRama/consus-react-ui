import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {EntityListCard, EntityListCardProps} from './EntityListCard';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'EntityListCard',
    component: EntityListCard,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof EntityListCard>;

const Template: ComponentStory<typeof EntityListCard> = (args: EntityListCardProps) => {
    const theme = useTheme();
    return <EntityListCard {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    children: 'Entity',
    active: false
};

Primary.argTypes = {
    confirmationRemoveMessage: {
        control: {
            type: 'text'
        }
    },
    active: {
        control: {
            type: 'boolean'
        }
    },
    theme: {
        table: {
            disable: true,
        },
    },
};
