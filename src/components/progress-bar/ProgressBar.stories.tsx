import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ProgressBar, ProgressBarProps} from './ProgressBar';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'ProgressBar',
    component: ProgressBar,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof ProgressBar>;

const Template: ComponentStory<typeof ProgressBar> = (args: ProgressBarProps) => {
    const theme = useTheme();
    return <ProgressBar {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    color: 'primary.normal'
};
