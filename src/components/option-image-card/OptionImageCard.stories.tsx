import type {Meta, StoryObj} from '@storybook/react';
import { OptionImageCard } from './OptionImageCard';
import ExampleImage from './example.jpg';

const meta: any = {
    title: 'Card/OptionImageCard',
    component: OptionImageCard,
    tags: ['autodocs'],
} satisfies Meta<typeof OptionImageCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        name: 'Option 1',
        image: ExampleImage,
        active: false,
        minWidth: 100,
    },
};
