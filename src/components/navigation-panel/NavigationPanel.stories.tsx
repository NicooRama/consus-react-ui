import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {NavigationPanel, NavigationPanelProps} from './NavigationPanel';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'NavigationPanel/NavigationPanel',
    component: NavigationPanel,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof NavigationPanel>;

const Template: ComponentStory<typeof NavigationPanel> = (args: NavigationPanelProps) => {
    const theme = useTheme();
    return <NavigationPanel {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    actualStep: 1,
    totalSteps: 3,
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
