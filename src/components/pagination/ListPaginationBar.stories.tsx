import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ListPaginationBar, ListPaginationBarProps} from './ListPaginationBar';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'ListPaginationBar',
    component: ListPaginationBar,
} as ComponentMeta<typeof ListPaginationBar>;

const Template: ComponentStory<typeof ListPaginationBar> = (args: ListPaginationBarProps) => (
    <ListPaginationBar {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    items:  Array.from(new Array(100),(_,index)=> `Item ${index}` ),
    pageSize: 5,
    onPageChange: (items: any) => { console.log(items) }
};
