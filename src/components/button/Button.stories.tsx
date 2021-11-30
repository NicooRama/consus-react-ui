// src/components/Button.stories.js
import React from 'react';
import {Button} from "./Button";

export default {
    title: 'Example/Button',
    component: Button,
    argTypes: {
        backgroundColor: { control: 'color' },
    },
};

const Template = (args: any) => (<Button {...args} />);

export const Default = Template.bind({});

(Default as any).args = {
    label: 'My Button',
};
