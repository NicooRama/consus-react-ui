import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ConfirmationPopoverButton, ConfirmationPopoverButtonProps} from './ConfirmationPopoverButton';
import {parseArgs} from "../storybook.utils";
import {popoverStoriesStyles} from "./popoverStories.styles";

export default {
    title: 'ConfirmationPopoverButton',
    component: ConfirmationPopoverButton,
} as ComponentMeta<typeof ConfirmationPopoverButton>;

const Template: ComponentStory<typeof ConfirmationPopoverButton> = (args: ConfirmationPopoverButtonProps) => (
    <div style={popoverStoriesStyles}>
        <ConfirmationPopoverButton {...parseArgs(args)} />
    </div>
)

export const Primary = Template.bind({});

Primary.args = {
    message: 'Confirm the operation',
    onAccept: () => new Promise(resolve => setTimeout(resolve, 1000)),
    onCancel: () => new Promise(resolve => setTimeout(resolve, 1000))
};
