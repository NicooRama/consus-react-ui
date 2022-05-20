import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonButtonList, SkeletonButtonListProps} from './SkeletonButtonList';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'Skeletons/SkeletonButtonList',
    component: SkeletonButtonList,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonButtonList>;

const Template: ComponentStory<typeof SkeletonButtonList> = (args: SkeletonButtonListProps) => {
    const theme = useTheme();
    return <SkeletonButtonList {...parseArgs(args)} theme={theme} />
}

export const Primary = Template.bind({});

Primary.args = {
    quantity: 4,
    width: '50px',
    height: '50px',
};

Primary.argTypes = disableDummyArgTypes;
