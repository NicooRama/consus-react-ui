import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Button, ButtonProps} from './Button';
import {parseArgs, styledComponentDecorator, VariantsDisplay} from "../storybook.utils";
import {useTheme} from '@emotion/react';
import styled from '@emotion/styled';
import {Divider} from "../divider/Divider";

/** @jsxImportSource @emotion/react */

export default {
    title: 'Buttons/Button',
    component: Button,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof Button>;

const Template: ComponentStory<typeof Button> = (args: ButtonProps) => {
    const theme = useTheme();
    return <Button {...parseArgs(args)} theme={theme}>{args.children}</Button>
}

const VariantsTemplate: ComponentStory<typeof Button> = (args: ButtonProps) => {
    const theme = useTheme();
    return <VariantsDisplay>
            <Button {...parseArgs(args)} variant={'primary'} theme={theme}>{args.children}</Button>
            <Button {...parseArgs(args)} variant={'secondary'} theme={theme}>{args.children}</Button>
            <Button {...parseArgs(args)} variant={'tertiary'} theme={theme}>{args.children}</Button>
    </VariantsDisplay>
}

export const Primary = Template.bind({});
export const Variants = VariantsTemplate.bind({});

Primary.args = {
    children: "I'm a Button",
    tag: 'button'
};

Variants.args = {
    children: "I'm a Button",
    tag: 'button'
};

Variants.argTypes = {
    variant: {
                table: {
            disable: true,
        },
    },
};
