import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {SkeletonList, SkeletonListProps} from './SkeletonList';
import {parseArgs, styledComponentDecorator} from "../../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'SkeletonList',
    component: SkeletonList,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof SkeletonList>;

const Template: ComponentStory<typeof SkeletonList> = (args: SkeletonListProps) => {
    const theme = useTheme();
    return <SkeletonList {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    cardWidth: '85px'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
