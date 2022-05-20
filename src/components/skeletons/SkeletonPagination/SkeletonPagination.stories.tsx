import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonPagination} from './SkeletonPagination';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'Skeletons/SkeletonPagination',
    component: SkeletonPagination,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonPagination>;

const Template: ComponentStory<typeof SkeletonPagination> = (args: any) => {
    const theme = useTheme();
    return <SkeletonPagination {...parseArgs(args)} theme={theme}/>;
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = disableDummyArgTypes;
