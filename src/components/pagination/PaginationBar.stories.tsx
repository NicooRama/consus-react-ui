import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {PaginationBar, PaginationBarProps} from './PaginationBar';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'PaginationBar',
    component: PaginationBar,
} as ComponentMeta<typeof PaginationBar>;

const Template: ComponentStory<typeof PaginationBar> = (args: PaginationBarProps) => (
    <PaginationBar {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    pageCount: 15,
};
