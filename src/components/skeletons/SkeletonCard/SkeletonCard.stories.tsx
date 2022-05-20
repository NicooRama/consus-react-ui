import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonCard, SkeletonCardProps} from './SkeletonCard';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';
/** @jsxImportSource @emotion/react */

export default {
    title: 'Skeletons/SkeletonCard',
    component: SkeletonCard,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonCard>;

const Template: ComponentStory<typeof SkeletonCard> = (args: SkeletonCardProps) => {
    const theme = useTheme();
    return <SkeletonCard {...parseArgs(args)} theme={theme} />;
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = disableDummyArgTypes;
