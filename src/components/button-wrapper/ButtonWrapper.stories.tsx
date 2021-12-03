import React from 'react';

import { ComponentStory, ComponentMeta } from '@storybook/react';

import {ButtonProps} from '../button/Button';
import {ButtonWrapper} from './ButtonWrapper';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'ButtonWrapper',
    component: ButtonWrapper,
} as ComponentMeta<typeof ButtonWrapper>;

const Template: ComponentStory<typeof ButtonWrapper> = (args: ButtonProps) => (
    <ButtonWrapper {...parseArgs(args)}>
        <div>
            I'm a div inside a Button wrapper
        </div>
    </ButtonWrapper>
)

export const Primary = Template.bind({});

Primary.args = {
};
