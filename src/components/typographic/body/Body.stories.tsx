import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Body} from './Body';
import {parseArgs} from "../../storybook.utils";
import {TypographicProps} from "../Typographic";
import {MeasureEnum, TypographicColor} from "../../../types";

export default {
    title: 'Typographic/Body',
    component: Body,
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
} as ComponentMeta<typeof Body>;

const Template: ComponentStory<typeof Body> = (args: TypographicProps) => (
    <Body {...parseArgs(args)}>{args.children}</Body>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a Body",
};
