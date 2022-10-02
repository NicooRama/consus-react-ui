import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Divider} from './Divider';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Divider',
    component: Divider,
    decorators: [
        (Story) => (
            <div style={{display: 'flex', height: 100}}>
              <Story />
            </div>
        )
    ]
} as ComponentMeta<typeof Divider>;

const Template: ComponentStory<typeof Divider> = (args: any) => (
    <Divider {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {};
