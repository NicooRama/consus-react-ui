import type {Meta, StoryObj} from '@storybook/react';
import { SelectableCard } from './SelectableCard';

const meta: any = {
    title: 'Card/SelectableCard',
    component: SelectableCard,
    tags: ['autodocs'],
} satisfies Meta<typeof SelectableCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        children: <div style={{padding: 16}}>Selectable Card</div>,
        active: false,
        minWidth: 100,
    },
};
