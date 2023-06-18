import type {Meta, StoryObj} from '@storybook/react';
import {NotFoundPage} from './NotFoundPage.tsx';

const meta: any = {
    title: 'Layout/NotFoundPage',
    component: NotFoundPage,
    tags: ['autodocs'],
} satisfies Meta<typeof NotFoundPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
    },
};
