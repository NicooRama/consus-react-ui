import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';
import {Image, ImageProps} from "./Image";

export default {
    title: 'Image/Image',
    component: Image,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof Image>;

const Template: ComponentStory<typeof Image> = (args: ImageProps) => {
    const theme = useTheme();
    return <Image {...parseArgs(args)} theme={theme} />
}

export const Primary = Template.bind({});

Primary.args = {
    src: 'https://us.123rf.com/450wm/aquir/aquir1909/aquir190907813/129839336-example-button-example-rounded-green-sign-example.jpg?ver=6',
    alt: 'example',
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
