import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {RichInput, RichInputProps} from './RichInput';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../../storybook.utils";

export default {
    title: 'RichInput',
    component: RichInput,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof RichInput>;

const Template: ComponentStory<typeof RichInput> = (args: RichInputProps) => {
    const theme = useTheme();
    return <RichInput {...parseArgs(args)} theme={theme}/>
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
