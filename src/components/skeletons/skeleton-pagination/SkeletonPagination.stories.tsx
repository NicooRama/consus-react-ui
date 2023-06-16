import type {Meta, StoryObj} from '@storybook/react';
import {SkeletonPagination} from './SkeletonPagination.tsx';
import {disableDummyArgTypes} from "../../../storybook.utils.tsx";

const meta: any = {
    title: 'Skeletons/SkeletonPagination',
    component: SkeletonPagination,
    tags: ['autodocs'],
} satisfies Meta<typeof SkeletonPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
    },
    argTypes: {
        ...disableDummyArgTypes
    }
};
