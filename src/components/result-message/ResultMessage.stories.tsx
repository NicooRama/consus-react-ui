import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ResultMessage, ResultMessageProps} from './ResultMessage';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'ResultMessage',
    component: ResultMessage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ResultMessage>;

const Template: ComponentStory<typeof ResultMessage> = (args: ResultMessageProps) => {
    const theme = useTheme();
    return <ResultMessage {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    title: 'Resultado',
    message: 'Un mensaje descriptivo',
    onButtonClick: () => console.log('Hi'),
    buttonText: 'Saludar'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
