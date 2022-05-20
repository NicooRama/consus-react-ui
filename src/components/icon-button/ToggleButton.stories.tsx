import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ToggleButton, ToggleButtonProps} from './ToggleButton';
import {makeControlForObjectArray, parseArgs} from "../storybook.utils";
import * as icons from "@fortawesome/free-regular-svg-icons";
import {faEye, faEyeSlash} from "@fortawesome/free-regular-svg-icons";

export default {
    title: 'Buttons/ToggleButton',
    component: ToggleButton,
} as ComponentMeta<typeof ToggleButton>;

const Template: ComponentStory<typeof ToggleButton> = (args: ToggleButtonProps) => (
    <ToggleButton {...parseArgs(args)}>{args.children}</ToggleButton>
)

export const Primary = Template.bind({});

Primary.args = {
    enabled: true,
    onClick: () => console.log('click!'),
    children: 'Toggle'
};

Primary.argTypes = {
    enabledIcon: makeControlForObjectArray(Object.values(icons), '3', 'select', faEye),
    disabledIcon: makeControlForObjectArray(Object.values(icons), '3', 'select', faEyeSlash),
}
