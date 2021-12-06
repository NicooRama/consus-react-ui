import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Subtitle} from './Subtitle';
import {parseArgs} from "../../storybook.utils";
import {TypographicProps} from "../Typographic";
import {MeasureEnum, TypographicColor} from "../../../types";

export default {
    title: 'Typographic/Subtitle',
    component: Subtitle,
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
} as ComponentMeta<typeof Subtitle>;

const Template: ComponentStory<typeof Subtitle> = (args: TypographicProps) => (
    <Subtitle {...parseArgs(args)}>{args.children}</Subtitle>
)

export const Primary = Template.bind({});

Primary.args = {
    children: "I'm a Subtitle",
};
