import type {Meta, StoryObj} from '@storybook/react';
import { SortOrder } from './SortOrder';

const meta: any = {
    title: 'Table/SortOrder',
    component: SortOrder,
    tags: ['autodocs'],
} satisfies Meta<typeof SortOrder>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
    },
};
