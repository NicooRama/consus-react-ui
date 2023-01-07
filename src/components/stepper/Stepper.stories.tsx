import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Stepper, StepperProps} from './Stepper';
import {useTheme} from '@emotion/react';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";

export default {
    title: 'Stepper',
    component: Stepper,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof Stepper>;

const Template: ComponentStory<typeof Stepper> = (args: StepperProps) => {
    const theme = useTheme();
    return <Stepper {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    steps: [
        {
            title: 'Paso 1',
            status: 'completed'
        },
        {
            title: 'Paso 2',
            status: 'actual'
        },
        {
            title: 'Paso 3',
            status: 'uncompleted'
        },
    ],
    activeStep: 2,
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
