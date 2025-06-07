import type {Meta, StoryObj} from '@storybook/react';
import { SmartImage } from './SmartImage';
import ExampleImage from './example.jpg';

const meta: any = {
    title: 'Core/SmartImage',
    component: SmartImage,
    tags: ['autodocs'],
} satisfies Meta<typeof SmartImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        src: ExampleImage,
    },
};

export const WithError: Story = {
    args: {
        src: 'https://via.placeholder.com/150',
    },
};
