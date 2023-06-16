import type {Meta, StoryObj} from '@storybook/react';
import {SkeletonLoader} from './SkeletonLoader.tsx';
import {SkeletonText} from "../skeleton-text/SkeletonText.tsx";
import {disableDummyArgTypes} from "../../../storybook.utils.tsx";

const meta: any = {
    title: 'Skeletons/SkeletonLoader',
    component: SkeletonLoader,
    tags: ['autodocs'],
} satisfies Meta<typeof SkeletonLoader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        loading: true,
        skeleton: <SkeletonText />,
        children: 'Contenido'
    },
    argTypes: {
        ...disableDummyArgTypes
    }
};
