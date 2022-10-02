import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Select, SelectProps} from './Select';
import {makeControlForObjectArray, parseArgs} from "../storybook.utils";

export default {
    title: 'Select',
    component: Select,
} as ComponentMeta<typeof Select>;

const Template: ComponentStory<typeof Select> = (args: SelectProps) => (
    <Select {...parseArgs(args)} />
)

export const Strings = Template.bind({});
export const Objects = Template.bind({});
export const Function = Template.bind({});

const stringItems = ["Item 1", "Item 2", "Item 3", "Un item demasiado largo largo largo largo demasiado largo largo"];

Strings.args = {
    items: stringItems,
};

// eslint-disable-next-line @typescript-eslint/no-unused-expressions
Strings.argTypes = {
    selected: {
        options: stringItems,
        control: { type: 'select' },
    },
};

const items = [
    {
        value: 'item1',
        description: 'Item 1',
    },
    {
        value: 'item2',
        description: 'Item 2',
    },
    {
        value: 'item3',
        description: 'Item 3',
    },
    {
        value: 'item4',
        description: 'Item 4',
    },
    {
        value: 'item5',
        description: 'Item 5',
    },
];

Objects.args = {
    items,
    render: 'description',
};

Objects.argTypes = {
    selected: makeControlForObjectArray(items, "description"),
};

Function.args = {
    items,
    render: (item: any) => <div>{item.description}</div>,
};

Function.argTypes = {
    selected: makeControlForObjectArray(items, "description"),
};
