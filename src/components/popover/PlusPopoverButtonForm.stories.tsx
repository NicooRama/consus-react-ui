import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {PlusPopoverButtonForm, PlusPopoverButtonFormProps} from './PlusPopoverButtonForm';
import {parseArgs} from "../storybook.utils";
import {popoverStoriesStyles} from "./popoverStories.styles";
import {Input} from "../input/Input";
import {Button} from "../button/Button";
import {Text} from "../text/Text";

export default {
    title: 'PlusPopoverButtonForm',
    component: PlusPopoverButtonForm,
} as ComponentMeta<typeof PlusPopoverButtonForm>;

const Template: ComponentStory<typeof PlusPopoverButtonForm> = (args: PlusPopoverButtonFormProps) => {
    return (
        <div style={popoverStoriesStyles}>
            <PlusPopoverButtonForm {...parseArgs(args)}>
                {
                    ({closeModal}) => (
                        <div style={{display: 'grid', gridGap: 8}}>
                            <Text size={'xs'}>Valor</Text>
                            <Input size={'xs'}/>
                            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gridGap: 8}}>
                                <Button onClick={closeModal}>Ok</Button>
                                <Button onClick={closeModal}>Cancelar</Button>
                            </div>
                        </div>
                    )
                }
            </PlusPopoverButtonForm>
        </div>
    )
}

export const Primary = Template.bind({});

Primary.args = {
    header: 'New Element',
    positions: ['top', 'bottom', 'left', 'right'],
};
