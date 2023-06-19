import type {Meta, StoryObj} from '@storybook/react';
import {Divider} from './Divider';

const meta: any = {
    title: 'Commons/Divider',
    component: Divider,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{display: 'flex', height: 100}}>
                <Story />
            </div>
        )
    ]
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
    },
};

export const Vertical: Story = {
    args: {
        orientation: 'vertical'
    }
}
