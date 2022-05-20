import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonSquare, SkeletonSquareProps} from './SkeletonSquare';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'Skeletons/SkeletonSquare',
    component: SkeletonSquare,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonSquare>;

const Template: ComponentStory<typeof SkeletonSquare> = (args: SkeletonSquareProps) => {
    return <SkeletonSquare {...parseArgs(args)} />;
}

export const Primary = Template.bind({});

Primary.args = {
    width: '150px',
    height: '150px',
};

Primary.argTypes = disableDummyArgTypes;
