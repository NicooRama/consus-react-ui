import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {LoaderWrapper, LoaderWrapperProps} from './LoaderWrapper';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'LoaderWrapper',
    component: LoaderWrapper,
} as ComponentMeta<typeof LoaderWrapper>;

const Template: ComponentStory<typeof LoaderWrapper> = (args: LoaderWrapperProps) => (
    <LoaderWrapper {...parseArgs(args)}>{args.children}</LoaderWrapper>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a loading content",
    loading: false,
};
