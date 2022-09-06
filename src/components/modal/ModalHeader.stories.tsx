import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {ModalHeader, ModalHeaderProps} from './ModalHeader';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'ModalHeader',
    component: ModalHeader,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof ModalHeader>;

const Template: ComponentStory<typeof ModalHeader> = (args: ModalHeaderProps) => {
    const theme = useTheme();
    return <ModalHeader {...parseArgs(args)} theme={theme}>{args.children}</ModalHeader>
}

export const Primary = Template.bind({});

Primary.args = {
    children: 'Title'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
