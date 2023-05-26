import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {parseArgs, styledComponentDecorator} from "../../storybook.utils";
import {useTheme} from '@emotion/react';
import {ListItems, ListItemsProps} from "./ListItems";

export default {
    title: 'ListItems',
    component: ListItems,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ListItems>;

const Template: ComponentStory<typeof ListItems> = (args: ListItemsProps) => {
    const theme = useTheme();
    return <ListItems {...parseArgs(args)} theme={theme}>{args.children}</ListItems>
}

export const Primary = Template.bind({});

Primary.args = {
    children: <>
        <li>Item 1</li>
        <li>Item 2</li>
        <li>Item 3</li>
        <li>Item 4</li>
        <li>Item 5</li>
    </>
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
