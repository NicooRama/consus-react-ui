import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Loader} from './Loader';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Loader',
    component: Loader,
} as ComponentMeta<typeof Loader>;

const Template: ComponentStory<typeof Loader> = (args: any) => (
    <Loader {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {};
