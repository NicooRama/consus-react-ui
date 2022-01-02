import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {RadioButton, RadioButtonProps} from './RadioButton';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'RadioButton',
    component: RadioButton,
} as ComponentMeta<typeof RadioButton>;

const Template: ComponentStory<typeof RadioButton> = (args: RadioButtonProps) => (
    <RadioButton {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a radio button",
    onCheck: () => console.log('pressed on check'),
    checked: true,
};
