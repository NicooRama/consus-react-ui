import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonCardList, SkeletonCardListProps} from './SkeletonCardList';
import {disableDummyArgTypes, parseArgs, styledComponentDecorator} from "../../storybook.utils";
import { useTheme } from '@emotion/react';

export default {
    title: 'Skeletons/SkeletonCardList',
    component: SkeletonCardList,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof SkeletonCardList>;

const Template: ComponentStory<typeof SkeletonCardList> = (args: SkeletonCardListProps) => {
    const theme = useTheme();
    return <SkeletonCardList {...parseArgs(args)} theme={theme} />
}

export const Primary = Template.bind({});

Primary.args = {
    quantity: 4,
    cardHeight: '150px'
};

Primary.argTypes = disableDummyArgTypes;
