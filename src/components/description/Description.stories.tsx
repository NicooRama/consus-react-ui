import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Description, DescriptionProps} from './Description';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'Description',
    component: Description,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof Description>;

const Template: ComponentStory<typeof Description> = (args: DescriptionProps) => {
    const theme = useTheme();
    return <Description {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    content: 'Write some html'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
