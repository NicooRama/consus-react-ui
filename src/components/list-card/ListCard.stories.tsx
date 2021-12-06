import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ListCard, ListCardProps} from './ListCard';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'ListCard',
    component: ListCard,
} as ComponentMeta<typeof ListCard>;

const Template: ComponentStory<typeof ListCard> = (args: ListCardProps) => (
    <ListCard {...parseArgs(args)}>{args.children}</ListCard>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a Card",
};
