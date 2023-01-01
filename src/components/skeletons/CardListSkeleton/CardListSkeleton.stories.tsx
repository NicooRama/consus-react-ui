import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {CardListSkeleton, CardListSkeletonProps} from './CardListSkeleton';
import {parseArgs, styledComponentDecorator} from "../../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'Skeletons/CardListSkeleton',
    component: CardListSkeleton,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof CardListSkeleton>;

const Template: ComponentStory<typeof CardListSkeleton> = (args: CardListSkeletonProps) => {
    const theme = useTheme();
    return <CardListSkeleton {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
