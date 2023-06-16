import type {Meta, StoryObj} from '@storybook/react';
import {SkeletonCardList} from './SkeletonCardList.tsx';
import {disableDummyArgTypes} from "../../../storybook.utils.tsx";

const meta: any = {
    title: 'Skeletons/SkeletonCardList',
    component: SkeletonCardList,
    tags: ['autodocs'],
} satisfies Meta<typeof SkeletonCardList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
    },
    argTypes: {
        ...disableDummyArgTypes
    }
};
