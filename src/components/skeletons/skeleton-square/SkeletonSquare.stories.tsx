import type {Meta, StoryObj} from '@storybook/react';
import {SkeletonSquare} from './SkeletonSquare.tsx';
import {disableDummyArgTypes} from "../../../storybook.utils.tsx";

const meta: any = {
    title: 'Skeletons/SkeletonSquare',
    component: SkeletonSquare,
    tags: ['autodocs'],
} satisfies Meta<typeof SkeletonSquare>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        width: '150px',
        height: '150px',
    },
    argTypes: {
        ...disableDummyArgTypes
    }
};
