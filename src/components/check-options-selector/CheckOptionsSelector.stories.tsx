import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {CheckOptionsSelector, CheckOptionsSelectorProps} from './CheckOptionsSelector';
import {makeControlForObjectArray, makeControlForRender, parseArgs} from "../storybook.utils";

export default {
    title: 'CheckOptionsSelector',
    component: CheckOptionsSelector,
} as ComponentMeta<typeof CheckOptionsSelector>;

const Template: ComponentStory<typeof CheckOptionsSelector> = (args: CheckOptionsSelectorProps) => (
    <CheckOptionsSelector {...parseArgs(args)} />
)

export const Strings = Template.bind({});
export const Objects = Template.bind({});

const stringOptions = ['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5'];

Strings.args = {
    options: stringOptions,
};

Strings.argTypes = {
    selecteds: {
        options: stringOptions,
        control: {type: 'multi-select'},
    },
};

const objectOptions = [
    {
        value: 'option1',
        description: 'Option 1'
    },
    {
        value: 'option2',
        description: 'Option 2'
    },
    {
        value: 'option3',
        description: 'Option 3'
    },
    {
        value: 'option4',
        description: 'Option 4'
    },
    {
        value: 'option5',
        description: 'Option 5'
    },
];

Objects.args = {
    options: objectOptions,
    render: 'description',
};

Objects.argTypes = {
    selecteds: {
        ...makeControlForObjectArray(objectOptions, 'description', 'multi-select'),
        defaultValue: [],
    },
    render: makeControlForRender(objectOptions[0], 'description'),
};
