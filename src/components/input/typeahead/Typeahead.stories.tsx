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

const TemplateWithTwoInputs: ComponentStory<typeof Typeahead> = (args: TypeaheadProps) => {
    return <>
        <Typeahead {...parseArgs(args)} />
        <Typeahead {...parseArgs(args)} />
    </>
}

export const Primary = Template.bind({});
export const WithTwoInputs = TemplateWithTwoInputs.bind({});
export const WithObjects = Template.bind({});
export const ControlledSort = Template.bind({});

const argTypes = {
    multiple: {
        control: {
            type: 'boolean',
        }
    }
};

Primary.argTypes = argTypes;
WithTwoInputs.argTypes = argTypes;

Primary.args = {
    options: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"]
};

WithTwoInputs.args = {
    options: [{name: "Item 1"}, {name: "Item 2"}, {name: "Item 3"}, {name: "Item 4"}, {name: "Item 5"}],
    labelKey: 'name',
    clearButton: true,
    id: 'typeahead'
}

WithObjects.args = {
    options: [{name: "Item 1"}, {name: "Item 2"}, {name: "Item 3"}, {name: "Item 4"}, {name: "Item 5"}],
    labelKey: 'name',
    clearButton: true,
    id: 'typeahead'
};

ControlledSort.args = {
    options: [{name: 'Frutilla'}, {name: "Banana con chocolate"}, {name: "Chocolate amargo"}, {name: "Chocolate semiamargo"}, {name: "Item 4"}, {name: "Item 5"}],
    labelKey: 'name',
    clearButton: true,
    id: 'typeahead'
};

WithObjects.argTypes = argTypes;
