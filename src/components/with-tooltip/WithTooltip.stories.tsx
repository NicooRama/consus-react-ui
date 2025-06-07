import type {Meta, StoryObj} from '@storybook/react';
import { WithTooltip } from './WithTooltip';
import React from 'react';

const meta: any = {
    title: 'Core/WithTooltip',
    component: WithTooltip,
    tags: ['autodocs'],
} satisfies Meta<typeof WithTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        tooltipId: 'tooltip',
        content: 'This is a tooltip',
        children: <span>Hover me</span>,
    },
};
