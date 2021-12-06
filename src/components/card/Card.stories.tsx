import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Card, CardProps} from './Card';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Card',
    component: Card,
} as ComponentMeta<typeof Card>;

const Template: ComponentStory<typeof Card> = (args: CardProps) => (
    <Card {...parseArgs(args)}>
        {args.children}
    </Card>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a text inside the card",
};
