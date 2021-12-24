import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {RangeDatePicker, RangeDatePickerProps} from './RangeDatePicker';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'RangeDatePicker',
    component: RangeDatePicker,
} as ComponentMeta<typeof RangeDatePicker>;

const Template: ComponentStory<typeof RangeDatePicker> = (args: RangeDatePickerProps) => (
    <RangeDatePicker {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.args = {
    startDate: new Date(),
    endDate: new Date(),
    onStartChange: (date: Date) => { console.log(date) },
    onEndChange: (date: Date) => { console.log(date) },
};
