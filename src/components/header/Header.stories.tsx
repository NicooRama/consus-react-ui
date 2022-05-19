import {Header, HeaderProps} from "./Header";
import { ComponentStory, ComponentMeta } from '@storybook/react';
import {parseArgs, routerDecorator} from "../storybook.utils";
import {Strings} from "../button-tabs/ButtonTabs.stories";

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
        id: 'components',
        link: '/',
        label: 'Components'
    },
    {
        id: 'stories',
        link: '/',
        label: 'Stories'
    },
];

Primary.args = {
    appName: 'React UI',
    centerButtons: centerButtonsArg,
    rightButtons: [
        {
            link: '/',
            label: 'Ingresar'
        },
    ],
}

Primary.argTypes = {
    active: {
        options: [...centerButtonsArg.map(x => x.id), 'Nothing...'],
        control: { type: 'select' },
    },
};
