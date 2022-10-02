import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Badge, BadgeProps} from './Badge';
import {parseArgs, styledComponentDecorator, VariantsDisplay} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'Badge',
    component: Badge,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof Badge>;

const Template: ComponentStory<typeof Badge> = (args: BadgeProps) => {
    const theme = useTheme();
    return <Badge {...parseArgs(args)} theme={theme}>{args.children}</Badge>
}

const VariantsTemplate: ComponentStory<typeof Badge> = (arg: BadgeProps) => {
    const theme = useTheme();
    return <div style={{display: 'grid', gridGap: 8}}>
        <Badge variant={'success'}>Success</Badge>
        <Badge variant={'warn'}>Warning</Badge>
        <Badge variant={'error'}>Error</Badge>
        <Badge variant={'info'}>Info</Badge>
    </div>
}

export const Primary = Template.bind({});
export const Variants = VariantsTemplate.bind({});

Primary.args = {
    children: 'Badge'
};

Variants.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
