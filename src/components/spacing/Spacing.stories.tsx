import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Spacing, SpacingProps} from './Spacing';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Spacing',
    component: Spacing,
    decorators: [(Story: any) => (
        <div style={{border: '1px solid black'}}>
            <Story />
        </div>
    )]
} as ComponentMeta<typeof Spacing>;

const Template: ComponentStory<typeof Spacing> = (args: SpacingProps) => (
    <Spacing {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {};
