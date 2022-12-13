import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonRadioButtonGroup, SkeletonRadioButtonGroupProps} from './SkeletonRadioButtonGroup';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../storybook.utils";

export default {
    title: 'Skeletons/SkeletonRadioButtonGroup',
    component: SkeletonRadioButtonGroup,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof SkeletonRadioButtonGroup>;

const Template: ComponentStory<typeof SkeletonRadioButtonGroup> = (args: SkeletonRadioButtonGroupProps) => {
    const theme = useTheme();
    return <SkeletonRadioButtonGroup {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
