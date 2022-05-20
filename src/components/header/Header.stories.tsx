import {Header, HeaderProps} from "./Header";
import { ComponentStory, ComponentMeta } from '@storybook/react';
import {parseArgs, routerDecorator} from "../storybook.utils";

export default {
    title: 'Header',
    component: Header,
    decorators: [routerDecorator]
} as ComponentMeta<typeof  Header>;

const Template: ComponentStory<typeof Header> = (args: HeaderProps) => (
    <Header {...parseArgs(args)} />
);

export const Primary = Template.bind({});

const centerButtonsArg = [
    {
        id: 'page1',
        link: '/',
        label: 'Page1'
    },
    {
        id: 'page2',
        link: '/',
        label: 'Page2'
    },
    {
        id: 'page3',
        link: '/',
        label: 'Page3'
    },
    {
        id: 'page4',
        link: '/',
        label: 'Page4'
    },
    {
        id: 'page5',
        link: '/',
        label: 'Page5'
    },
    {
        id: 'page6',
        link: '/',
        label: 'Page6'
    },
];

Primary.args = {
    appName: 'React UI',
    centerButtons: centerButtonsArg,
    rightButtons: [
        {
            link: '/',
            label: 'Button1'
        },
        {
            link: '/',
            label: 'Button2'
        },
        {
            link: '/',
            label: 'Button3'
        },
        {
            link: '/',
            label: 'Button4'
        },
    ],
}

Primary.argTypes = {
    active: {
        options: [...centerButtonsArg.map(x => x.id), 'Nothing...'],
        control: { type: 'select' },
    },
};
