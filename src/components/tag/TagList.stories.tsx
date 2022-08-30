import React from 'react';
import './taglist.stories.css';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {TagList, TagListProps} from './TagList';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'TagList',
    component: TagList,
} as ComponentMeta<typeof TagList>;

const Template: ComponentStory<typeof TagList> = (args: TagListProps) => (
    <TagList {...parseArgs(args)} />
)

export const Primary = Template.bind({});
export const ConditionalClassName = Template.bind({});

Primary.args = {
    items: ["Item 1", "Item 2", "Item 3", "Item 4"],
};

ConditionalClassName.args = {
    items: ["Item 1", "Item 2", "Item 3", "Item 4"],
    conditionalClassName: (item: any) => item === 'Item 2' ? 'tag-error' : '',
};
