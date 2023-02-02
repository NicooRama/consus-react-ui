import React, { useRef } from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Text, TextProps} from './Text';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';
import {ConsusTheme} from "../../styles/theme.interface";
import {Size} from "../../types";
import styled from '@emotion/styled';

export default {
    title: 'Text',
    component: Text,
    decorators: [styledComponentDecorator]
} as ComponentMeta<typeof Text>;

const Template: ComponentStory<typeof Text> = (args: TextProps) => {
    return <Text {...parseArgs(args)} href={ref}>{args.children}</Text>
}

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  column-gap: 24px;
`

const Section = styled.div`
  border-bottom: 1px solid #80808052;
  display: flex;
  gap: 8px;
  align-items: baseline;
`

const VariantsTemplate: ComponentStory<typeof Text> = (args: TextProps) => {
    const theme = useTheme() as ConsusTheme;
    return <Container>
        {Object.keys(theme.font.size).map((key: Size) => (
            <Section>
                <Text size={'xxs'} weight={'semiBold'} style={{width: 30}}>
                    {key}
                </Text>
                <Text size={'xxs'} weight={'semiBold'} style={{width: 5}}>
                    -
                </Text>
                <Text size={'xxs'} weight={'semiBold'} style={{width: 30}}>
                    {theme.font.size[key]}px
                </Text>
                <Text {...parseArgs(args)} size={key} style={{marginLeft: 16}}>{args.children}</Text>
            </Section>
        ))}
    </Container>
}

export const Primary = Template.bind({});
export const Variants = VariantsTemplate.bind({});

Primary.args = {
    children: "I'm a text"
};

Variants.args = {
    children: "I'm a text"
};

Variants.argTypes = {
    size: {
                table: {
            disable: true,
        },
    },
};
