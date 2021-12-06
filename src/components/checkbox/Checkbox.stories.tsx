import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Checkbox, CheckboxProps} from './Checkbox';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Checkbox',
    component: Checkbox,
    argTypes: {
        children: {
            control: { type: 'text' },
        },
    },
} as ComponentMeta<typeof Checkbox>;

const Template: ComponentStory<typeof Checkbox> = (args: CheckboxProps) => (
    <Checkbox {...parseArgs(args)}>{args.children}</Checkbox>
)

export const Primary = Template.bind({});

Primary.args = {
};
