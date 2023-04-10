import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Switch, SwitchProps} from './Switch';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'Switch',
    component: Switch,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof Switch>;

const Template: ComponentStory<typeof Switch> = (args: SwitchProps) => {
    const theme = useTheme();
    return <Switch {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    checked: false,
    checkedText: 'Checked',
    unCheckedText: 'Unchecked',
    width: 120,
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
