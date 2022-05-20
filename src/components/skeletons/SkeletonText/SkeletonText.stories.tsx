import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonText, SkeletonTextProps} from './SkeletonText';
import {disableDummyArgTypes, parseArgs} from "../../storybook.utils";
import {styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'Skeletons/SkeletonText',
    component: SkeletonText,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonText>;

const Template: ComponentStory<typeof SkeletonText> = (args: SkeletonTextProps) => {
    const theme = useTheme();
    return <SkeletonText {...parseArgs(args)} theme={theme}/>;
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = disableDummyArgTypes;
