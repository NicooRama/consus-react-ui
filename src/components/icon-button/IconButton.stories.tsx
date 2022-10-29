import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {IconButton, IconButtonProps} from './IconButton';
import {parseArgs, VariantsDisplay} from "../storybook.utils";
import { faCoffee } from '@fortawesome/free-solid-svg-icons'
import {faTrashAlt} from "@fortawesome/free-regular-svg-icons";
import {EditButton} from "./EditButton";
import {MinusButton} from "./MinusButton";
import {PlusButton} from "./PlusButton";
import {SubstractButton} from "./SubstractButton";
import {TrashButton} from "./TrashButton";

export default {
    title: 'Buttons/IconButton',
    component: IconButton,
} as ComponentMeta<typeof IconButton>;

const Template: ComponentStory<typeof IconButton> = (args: IconButtonProps) => (
    <IconButton {...parseArgs(args)}>{args.children}</IconButton>
)

const VariantsTemplate: ComponentStory<typeof IconButton> = (args: IconButtonProps) => (
    <VariantsDisplay>
        <IconButton {...parseArgs(args)} variant={'primary'}>{args.children}</IconButton>
        <IconButton {...parseArgs(args)} variant={'secondary'}>{args.children}</IconButton>
        <IconButton {...parseArgs(args)} variant={'tertiary'}>{args.children}</IconButton>
    </VariantsDisplay>
)

const EditButtonTemplate: ComponentStory<typeof EditButton> = (args: IconButtonProps) => (
    <EditButton {...parseArgs(args)}>{args.children}</EditButton>
)

const MinusButtonTemplate: ComponentStory<typeof MinusButton> = (args: IconButtonProps) => (
    <MinusButton {...parseArgs(args)}>{args.children}</MinusButton>
)

const PlusButtonTemplate: ComponentStory<typeof PlusButton> = (args: IconButtonProps) => (
    <PlusButton {...parseArgs(args)}>{args.children}</PlusButton>
)

const SubstractButtonTemplate: ComponentStory<typeof SubstractButton> = (args: IconButtonProps) => (
    <SubstractButton {...parseArgs(args)}>{args.children}</SubstractButton>
)

const TrashButtonTemplate: ComponentStory<typeof TrashButton> = (args: IconButtonProps) => (
    <TrashButton {...parseArgs(args)}>{args.children}</TrashButton>
)

export const Primary = Template.bind({});
export const Variants = VariantsTemplate.bind({});
export const EditButtonStory = EditButtonTemplate.bind({});
export const MinusButtonStory = MinusButtonTemplate.bind({});
export const PlusButtonStory = PlusButtonTemplate.bind({});
export const SubstractButtonStory = SubstractButtonTemplate.bind({});
export const TrashButtonStory = TrashButtonTemplate.bind({});

Primary.args = {
    icon: faCoffee,
    children: 'Coffe',
    tag: 'button',
};

Variants.args = {
    icon: faCoffee,
    children: 'Coffe',
    tag: 'button',
};

Variants.argTypes = {
    variant: {
                table: {
            disable: true,
        },
    },
};

EditButtonStory.args = {
    children: 'Edit'
}

MinusButtonStory.args = {
    children: 'Minus'
}

PlusButtonStory.args = {
    children: 'Plus'
}

SubstractButtonStory.args = {
    children: 'Substract'
}

TrashButtonStory.args = {
    children: ''
}
