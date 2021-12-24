import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Container, ContainerProps} from './Container';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Container',
    component: Container,
} as ComponentMeta<typeof Container>;

const Template: ComponentStory<typeof Container> = (args: ContainerProps) => (
    <Container {...parseArgs(args)}>{args.children}</Container>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a container",
};
