import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonButton, SkeletonButtonProps} from './SkeletonButton';
import {disableDummyArgTypes, parseArgs} from "../../storybook.utils";

export default {
    title: 'Skeletons/SkeletonButton',
    component: SkeletonButton,
} as ComponentMeta<typeof SkeletonButton>;

const Template: ComponentStory<typeof SkeletonButton> = (args: SkeletonButtonProps) => (
    <SkeletonButton {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    width: '150px'
};

Primary.argTypes = disableDummyArgTypes;
