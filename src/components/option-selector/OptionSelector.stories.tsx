import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {OptionSelector, OptionSelectorProps} from './OptionSelector';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'OptionSelector',
    component: OptionSelector,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof OptionSelector>;

const Template: ComponentStory<typeof OptionSelector> = (args: OptionSelectorProps) => {
    const theme = useTheme();
    return <OptionSelector {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    options: ['Opción 1', 'Opción 2', 'Opción 3']
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
