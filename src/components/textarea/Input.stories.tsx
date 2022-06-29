import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Input, InputProps} from './Input';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Input',
    component: Input,
} as ComponentMeta<typeof Input>;

const Template: ComponentStory<typeof Input> = (args: InputProps) => (
    <Input {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    value: "I'm a Input"
};
