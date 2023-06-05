import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';
import {CircleImage, CircleImageProps} from "./CircleImage";

export default {
    title: 'Image/CircleImage',
    component: CircleImage,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof CircleImage>;

const Template: ComponentStory<typeof CircleImage> = (args: CircleImageProps) => {
    const theme = useTheme();
    return <CircleImage {...parseArgs(args)} theme={theme} />
}

export const Primary = Template.bind({});

Primary.args = {
    src: 'https://us.123rf.com/450wm/aquir/aquir1909/aquir190907813/129839336-example-button-example-rounded-green-sign-example.jpg?ver=6',
    alt: 'example',
    size: 50,
    clickeable: false
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
