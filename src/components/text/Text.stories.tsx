import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Text, TextProps} from './Text';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Text',
    component: Text,
} as ComponentMeta<typeof Text>;

const Template: ComponentStory<typeof Text> = (args: TextProps) => (
    <Text {...parseArgs(args)}>{args.children}</Text>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a text"
};
