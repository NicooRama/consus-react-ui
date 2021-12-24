import React from 'react';
import {BrowserRouter} from 'react-router-dom';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {Header, HeaderProps} from './Header';
import {parseArgs} from "../storybook.utils";

export default {
    title: 'Header',
    component: Header,
} as ComponentMeta<typeof Header>;

const Template: ComponentStory<typeof Header> = (args: HeaderProps) => (
    <BrowserRouter>
        <Header {...parseArgs(args)} />
    </BrowserRouter>
)

export const Primary = Template.bind({});

Primary.args = {
    appName: 'Storybook',
    centerButtons: [
        {label: 'Page 1', link: '/page1'},
        {label: 'Page 2', link: '/page2'},
        {label: 'Page 3', link: '/page3'},
    ],
    rightButtons: [
        {label: 'SignIn', link: '/SignIn'},
        {label: 'SignUp', link: '/signup'},
    ]
};
