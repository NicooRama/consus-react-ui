import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonCircleImage, SkeletonCircleImageProps} from './SkeletonCircleImage';
import {disableDummyArgTypes, parseArgs} from "../../storybook.utils";


export default {
    title: 'Skeletons/SkeletonCircleImage',
    component: SkeletonCircleImage,
} as ComponentMeta<typeof SkeletonCircleImage>;

const Template: ComponentStory<typeof SkeletonCircleImage> = (args: SkeletonCircleImageProps) => (
    <SkeletonCircleImage {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    size: 50,
};

Primary.argTypes = disableDummyArgTypes;
