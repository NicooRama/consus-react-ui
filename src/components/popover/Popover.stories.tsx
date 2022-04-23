import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Popover, PopoverProps} from './Popover';
import {parseArgs} from "../storybook.utils";
import {PopoverContent} from "./PopoverContent";
import {popoverStoriesStyles} from "./popoverStories.styles";

export default {
    title: 'Popover',
    component: Popover,
} as ComponentMeta<typeof Popover>;

const Template: ComponentStory<typeof Popover> = (args: PopoverProps) => (
    <div style={popoverStoriesStyles}>
        <Popover {...parseArgs(args)}>
            <span>hover me</span>
        </Popover>
    </div>
)

export const Primary = Template.bind({});

Primary.args = {
    header: 'Title',
    content: "I'm a popover",
    isOpen: true,
    positions: ['top', 'bottom', 'left', 'right'],
    onClose: () => {console.log("Closed")},
};
