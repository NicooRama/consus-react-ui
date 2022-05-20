import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonInput} from './SkeletonInput';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';


export default {
    title: 'Skeletons/SkeletonInput',
    component: SkeletonInput,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonInput>;

const Template: ComponentStory<typeof SkeletonInput> = (args: any) => {
    const theme = useTheme();
    return <SkeletonInput {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = disableDummyArgTypes;
