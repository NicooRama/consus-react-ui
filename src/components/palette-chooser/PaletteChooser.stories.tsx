import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {PaletteChooser, PaletteChooserProps} from './PaletteChooser';
import {parseArgs} from "../storybook.utils";
import {Text} from '../text/Text';
import {Button} from "../button/Button";

export default {
    title: 'PaletteChooser',
    component: PaletteChooser,
} as ComponentMeta<typeof PaletteChooser>;

const Template: ComponentStory<typeof PaletteChooser> = (args: PaletteChooserProps) => {
    return (
        <div>
            <Text size={'md'} weight={'semiBold'}>Instrucciones</Text>
            <ol>
                <li>Elegir el 500 y verificar como se ve en el boton de ejemplo</li>
                <li>Elegir el 900 y el 100</li>
                <li>Elegir el 700 y el 300</li>
                <li>Elegir los restantes</li>
            </ol>
            <Button style={{backgroundColor: args.color500, border: 0, marginBottom: 16}} onClick={() => {}}>I'm a button</Button>
            <PaletteChooser {...parseArgs(args)} />
        </div>
    )
}

export const Primary = Template.bind({});

Primary.args = {};

Primary.argTypes = {
    color900: {
        control: 'color',
    },
    color800: {
        control: 'color',
    },
    color700: {
        control: 'color',
    },
    color600: {
        control: 'color',
    },
    color500: {
        control: 'color',
    },
    color400: {
        control: 'color',
    },
    color300: {
        control: 'color',
    },
    color200: {
        control: 'color',
    },
    color100: {
        control: 'color',
    },
};
