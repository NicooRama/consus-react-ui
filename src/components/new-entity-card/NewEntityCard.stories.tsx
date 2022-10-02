import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {NewEntityCard, NewEntityCardProps} from './NewEntityCard';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'NewEntityCard',
    component: NewEntityCard,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof NewEntityCard>;

const Template: ComponentStory<typeof NewEntityCard> = (args: NewEntityCardProps) => {
    const theme = useTheme();
    return <NewEntityCard {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    description: 'New entity'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
