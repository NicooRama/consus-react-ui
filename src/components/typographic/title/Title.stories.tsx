import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Title} from './Title';
import {parseArgs} from "../../storybook.utils";
import {TypographicProps} from "../Typographic";
import {MeasureEnum, TypographicColor} from "../../../types";

export default {
    title: 'Typographic/Title',
    component: Title,
    argTypes: {
        color: {
            options: Object.values(TypographicColor),
            control: { type: 'radio' },
        },
        size: {
            options: Object.values(MeasureEnum),
            control: { type: 'radio' },
        },
        className: {
            control: { type: 'text' },
        },
    },
} as ComponentMeta<typeof Title>;

const Template: ComponentStory<typeof Title> = (args: TypographicProps) => (
    <Title {...parseArgs(args)}>{args.children}</Title>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a Title",
};
