import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonSquareCard, SkeletonSquareCardProps} from './SkeletonSquareCard';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";

export default {
    title: 'Skeletons/SkeletonSquareCard',
    component: SkeletonSquareCard,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonSquareCard>;

const Template: ComponentStory<typeof SkeletonSquareCard> = (args: SkeletonSquareCardProps) => (
    <SkeletonSquareCard {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    height: '100px'
};

Primary.argTypes = disableDummyArgTypes;
