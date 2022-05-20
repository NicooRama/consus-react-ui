import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonLabel} from './SkeletonLabel';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'Skeletons/SkeletonLabel',
    component: SkeletonLabel,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonLabel>;

const Template: ComponentStory<typeof SkeletonLabel> = (args: any) => {
    const theme = useTheme();
    return <SkeletonLabel {...parseArgs(args)} theme={theme} />;
}

export const Primary = Template.bind({});

Primary.args = {};
