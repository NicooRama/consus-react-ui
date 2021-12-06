import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Icon, IconProps} from './Icon';
import {parseArgs} from "../storybook.utils";
import {icons} from "./icons";

export default {
    title: 'Icon',
    component: Icon,
} as ComponentMeta<typeof Icon>;

const Template: ComponentStory<typeof Icon> = (args: IconProps) => (
    <Icon {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    icon: icons.check,
};
