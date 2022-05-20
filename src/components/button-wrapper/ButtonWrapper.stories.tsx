import React from 'react';

import { ComponentStory, ComponentMeta } from '@storybook/react';

import {ButtonProps} from '../button/Button';
import {ButtonWrapper} from './ButtonWrapper';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Buttons/ButtonWrapper',
    component: ButtonWrapper,
} as ComponentMeta<typeof ButtonWrapper>;

const Template: ComponentStory<typeof ButtonWrapper> = (args: ButtonProps) => (
    <ButtonWrapper {...parseArgs(args)}>
        {args.children}
    </ButtonWrapper>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a text inside the button",
};
