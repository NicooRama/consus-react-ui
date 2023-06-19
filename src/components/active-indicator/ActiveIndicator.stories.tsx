import type {Meta, StoryObj} from '@storybook/react';
import {ActiveIndicator} from './ActiveIndicator';

const meta: any = {
    title: 'Commons/ActiveIndicator',
    component: ActiveIndicator,
    tags: ['autodocs'],
    decorators: [
        (Story) => <div style={{height: 50, width: 25, display: 'flex'}}>
            <Story />
        </div>
    ]
} satisfies Meta<typeof ActiveIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        active: true,
    },
};
