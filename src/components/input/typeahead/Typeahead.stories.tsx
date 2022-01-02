import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Typeahead} from './Typeahead';
import {parseArgs} from "../../storybook.utils";
import {TypeaheadProps} from "react-bootstrap-typeahead/types/types";

export default {
    title: 'Typeahead',
    component: Typeahead,
} as ComponentMeta<typeof Typeahead>;

const Template: ComponentStory<typeof Typeahead> = (args: TypeaheadProps) => (
    <Typeahead {...parseArgs(args)} />
)

export const Primary = Template.bind({});

Primary.argTypes = {
    multiple: {
        control: {
            type: 'boolean',
        }
    }
}

Primary.args = {
    options: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"]
};
