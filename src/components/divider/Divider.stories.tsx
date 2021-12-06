import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Divider} from './Divider';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Divider',
    component: Divider,
} as ComponentMeta<typeof Divider>;

const Template: ComponentStory<typeof Divider> = (args: any) => (
    <Divider {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {};
