import React from 'react';
import PropTypes from 'prop-types';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {DatePicker, DatePickerProps} from './DatePicker';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'DatePicker',
    component: DatePicker,
} as ComponentMeta<typeof DatePicker>;

const Template: ComponentStory<typeof DatePicker> = (args: DatePickerProps) => (
    <DatePicker {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    onChange: (date: Date) => { console.log(date) },
    selected: new Date(),
    inline: true,
};

Primary.argTypes = {
    selected: {
        control: 'date',
    }
}
