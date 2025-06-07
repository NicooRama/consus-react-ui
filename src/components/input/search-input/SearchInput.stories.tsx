import type {Meta, StoryObj} from '@storybook/react';
import { SearchInput } from './SearchInput';

const meta: any = {
    title: 'Input/SearchInput',
    component: SearchInput,
    tags: ['autodocs'],
} satisfies Meta<typeof SearchInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        onValueChange: (value: string) => {
            console.log(value);
        },
    },
};
