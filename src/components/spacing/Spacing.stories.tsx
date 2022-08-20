import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';
import {Text} from "../text/Text";

import {Spacing, SpacingProps} from './Spacing';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';
import {ConsusTheme} from "../../styles/theme.interface";
import {SpacingType} from "../../types";

/** @jsxImportSource @emotion/react */

export default {
    title: 'Spacing',
    component: Spacing,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof Spacing>;

const Template: ComponentStory<typeof Spacing> = (args: SpacingProps) => {
    const theme = useTheme();
    return <div style={{border: '1px solid transparent', backgroundColor: 'orange'}}>
        <Spacing {...parseArgs(args)} theme={theme}/>
    </div>
}

const HorizontalVariantsTemplate: ComponentStory<typeof Spacing> = (args: SpacingProps) => {
    const theme = useTheme() as ConsusTheme;
    return <div style={{display: 'flex', gap: 16, flexDirection: 'column'}}>
        {
            Object.keys(theme.spacing).map((key: SpacingType) => <div
                style={{display: 'flex', gap: 8, alignItems: 'center'}}>
                <Text size={'xxs'} weight={'semiBold'} style={{width: 30}}>
                    {key}
                </Text>
                <Text size={'xxs'} weight={'semiBold'} style={{width: 5}}>
                    -
                </Text>
                <Text size={'xxs'} weight={'semiBold'} style={{width: 30}}>
                    {theme.spacing[key]}px
                </Text>
                <div style={{width: theme.spacing[key], height: 16, backgroundColor: 'orange', marginLeft: 16}}/>
            </div>)
        }
    </div>
}

const VerticalVariantsTemplate: ComponentStory<typeof Spacing> = (args: SpacingProps) => {
    const theme = useTheme() as ConsusTheme;
    return <div style={{display: 'flex', gap: 16, flexDirection: 'row', alignItems: 'baseline'}}>
        {
            Object.keys(theme.spacing).map((key: SpacingType) => <div
                style={{display: 'flex', gap: 8, alignItems: 'center', flexDirection: 'column'}}>
                <div style={{height: theme.spacing[key], width: 16, backgroundColor: 'orange'}}/>
                <div style={{display: 'flex', gap: 4, width: 60, justifyContent: 'center'}}>
                    <Text size={'xxs'} weight={'semiBold'}>
                        {key}
                    </Text>
                    <Text size={'xxs'} weight={'semiBold'}>
                        -
                    </Text>
                    <Text size={'xxs'} weight={'semiBold'}>
                        {theme.spacing[key]}px
                    </Text>
                </div>
            </div>)
        }
    </div>
}

export const Primary = Template.bind({});
export const HorizontalVariants = HorizontalVariantsTemplate.bind({});
export const VerticalVariants = VerticalVariantsTemplate.bind({});

Primary.args = {};

HorizontalVariants.argTypes = {
    spacing: {
                table: {
            disable: true,
        },
    },
};

VerticalVariants.argTypes = {
    spacing: {
                table: {
            disable: true,
        },
    },
};
