import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {NavigationPanelSkeleton} from './NavigationPanelSkeleton';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'NavigationPanel/NavigationPanelSkeleton',
    component: NavigationPanelSkeleton,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof NavigationPanelSkeleton>;

const Template: ComponentStory<typeof NavigationPanelSkeleton> = (args: any) => {
    const theme = useTheme();
    return <NavigationPanelSkeleton {...parseArgs(args)} theme={theme}/>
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
