import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {InteractiveButton, InteractiveButtonProps} from './InteractiveButton';
import {makeControlForObjectArray, parseArgs} from "../storybook.utils";
import {InteractiveRemoveButton, InteractiveRemoveButtonProps} from "./InteractiveRemoveButton";
import * as icons from "@fortawesome/free-regular-svg-icons";

export default {
    title: 'Buttons/InteractiveButton',
    component: InteractiveButton,
} as ComponentMeta<typeof InteractiveButton>;

const Template: ComponentStory<typeof InteractiveButton> = (args: InteractiveButtonProps) => (
    <InteractiveButton {...parseArgs(args)} />
)

const InteractiveRemoveButtonTemplate: ComponentStory<typeof InteractiveRemoveButton> = (args: InteractiveRemoveButtonProps) => (
    <InteractiveRemoveButton {...parseArgs(args)} />
)

export const Primary = Template.bind({});
export const Remove = InteractiveRemoveButtonTemplate.bind({});

Primary.args = {
    onCorner: false,
};

Primary.argTypes = {
    icon: makeControlForObjectArray(Object.values(icons), '3')
}

Remove.args = {
    onCorner: false,
};

Remove.argTypes = {
    onCorner: false,
    color: {
                table: {
            disable: true,
        },
    },
    icon: {
                table: {
            disable: true,
        },
    },
};
