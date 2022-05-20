import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ButtonTabs, ButtonTabsProps} from './ButtonTabs';
import {makeControlForObjectArray, makeControlForRender, parseArgs} from "../storybook.utils";

export default {
    title: 'Buttons/ButtonTabs',
    component: ButtonTabs,
} as ComponentMeta<typeof ButtonTabs>;

const Template: ComponentStory<typeof ButtonTabs> = (args: ButtonTabsProps) => (
    <ButtonTabs {...parseArgs(args)} />
)

export const Strings = Template.bind({});
export const Objects = Template.bind({});

const stringTabs = ['Tab 1', 'Tab 2', 'Tab 3', 'Tab 4', 'Tab 5', 'Tab 6'];

Strings.args = {
    items: stringTabs,
    onClick: (item: any) => { console.log(item) },
};

Strings.argTypes = {
    selected: {
        options: stringTabs,
        control: { type: 'select' },
    },
};

const objectTabs = [
    {
        value: 'tab1',
        description: 'Tab 1',
    },
    {
        value: 'tab2',
        description: 'Tab 2',
    },
    {
        value: 'tab3',
        description: 'Tab 3',
    },
    {
        value: 'tab4',
        description: 'Tab 4',
    },
    {
        value: 'tab5',
        description: 'Tab 5',
    },
    {
        value: 'tab6',
        description: 'Tab 6',
    },
]

Objects.args = {
    items: objectTabs,
    onClick: (item: any) => { console.log(item) },
    render: 'description',
};

Objects.argTypes = {
    selected: makeControlForObjectArray(objectTabs, 'description'),
    render: makeControlForRender(objectTabs[0], 'description'),
};
