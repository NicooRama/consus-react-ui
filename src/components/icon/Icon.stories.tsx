import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Icon, IconProps} from './Icon';
import {Text} from '../text/Text';
import {parseArgs} from "../storybook.utils";
import {IconIndex, icons} from "./icons";
import styled from '@emotion/styled';

export default {
    title: 'Icon',
    component: Icon,
} as ComponentMeta<typeof Icon>;

const Template: ComponentStory<typeof Icon> = (args: IconProps) => (
    <Icon {...parseArgs(args)} />
)

const Container = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;

  & > div {
    display: flex;
    gap: 8px;
    align-items: center;
  }
`

const AllTemplate: ComponentStory<typeof Icon> = (args: IconProps) => (
    <Container>
        {
            Object.keys(icons).map((iconKey: IconIndex) => <div key={iconKey}>
                <Icon icon={icons[iconKey]} {...parseArgs(args)}/>
                <Text size={'sm'}>{iconKey}</Text>
            </div>)
        }
    </Container>
)

export const Primary = Template.bind({});
export const All = AllTemplate.bind({});

Primary.args = {
    icon: icons.check,
};

All.argTypes = {
    icon: {
        table: {
            disable: true,
        },
    },
};
