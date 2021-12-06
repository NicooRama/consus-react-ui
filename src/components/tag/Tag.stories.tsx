import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Tag, TagProps} from './Tag';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Tag',
    component: Tag,
} as ComponentMeta<typeof Tag>;

const Template: ComponentStory<typeof Tag> = (args: TagProps) => (
    <Tag {...parseArgs(args)}>{args.children}</Tag>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a Tag",
};
