
import React from 'react';

import { ComponentStory, ComponentMeta } from '@storybook/react';

import {Button, ButtonProps} from './Button';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Buttons/Button',
    component: Button,
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = (args: ButtonProps) => (
    <Button {...parseArgs(args)}>{args.children}</Button>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a Button"
};
