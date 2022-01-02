import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {RadioButtonGroup, RadioButtonGroupProps} from './RadioButtonGroup';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'RadioButtonGroup',
    component: RadioButtonGroup,
} as ComponentMeta<typeof RadioButtonGroup>;

const Template: ComponentStory<typeof RadioButtonGroup> = (args: RadioButtonGroupProps) => (
    <RadioButtonGroup {...parseArgs(args)} />
)

export const Primary = Template.bind({});

const options = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

Primary.argTypes = {
    selected: {
        options,
        control: { type: 'select' },
    },
}

Primary.args = {
    options,
    onCheck: (option: any) => console.log(`Checked: ${option}`)
};
