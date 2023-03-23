import React, {useState} from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {LeftSidebar, LeftSidebarProps} from './LeftSidebar';
import {parseArgs, routerDecorator, styledComponentDecorator} from "../storybook.utils";
import {icons} from "../icon/icons";
import {HamburgerButton} from "./HamburgerButton";
import {TopSidebar} from "./TopSidebar";
import {SidebarProvider} from "./SidebarContext";
import {Sidebar} from "./Sidebar";
import {fontAwesomeToIcon} from "../icon/icon.utils";
import {faCoffee} from "@fortawesome/free-solid-svg-icons";

export default {
    title: 'Sidebar',
    component: Sidebar,
    decorators: [styledComponentDecorator, routerDecorator]
} as ComponentMeta<typeof LeftSidebar>;

const Template: ComponentStory<typeof LeftSidebar> = (args: LeftSidebarProps) => {
    return <div>
        <SidebarProvider>
            <Sidebar {...parseArgs(args)}/>
            <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
                scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap
                into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the
                release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing
                software like Aldus PageMaker including versions of Lorem Ipsum.
            </p>
        </SidebarProvider>
    </div>
}

export const Primary = Template.bind({});
export const WithExternalButton = Template.bind({});

const check = icons.check;

Primary.args = {
    sections: [
        {
            title: '',
            buttons: [
                {
                    id: 'dashboard',
                    icon: check,
                    label: 'Dashboard',
                    to: ''
                },
                {
                    id: 'search',
                    icon: check,
                    label: 'Search',
                    to: ''
                },
                {
                    id: 'insights',
                    icon: check,
                    label: 'Insights',
                    to: ''
                },
                {
                    id: 'docs',
                    icon: check,
                    label: 'Docs',
                    to: ''
                },
            ]
        },
        {
            title: 'PRODUCTOS',
            buttons: [
                {
                    id: 'products',
                    icon: check,
                    label: 'Products',
                    to: ''
                },
            ]
        },
        {
            title: '',
            buttons: [
                {
                    id: 'dashboard',
                    icon: check,
                    label: 'Dashboard',
                    to: ''
                },
                {
                    id: 'search',
                    icon: check,
                    label: 'Search',
                    to: ''
                },
                {
                    id: 'insights',
                    icon: check,
                    label: 'Insights',
                    to: ''
                },
                {
                    id: 'docs',
                    icon: check,
                    label: 'Docs',
                    to: ''
                },
            ]
        },
    ],
};

Primary.argTypes = {
    active: ['dashboard', 'search', 'insights', 'docs', 'products']
}

WithExternalButton.args= {
    ...Primary.args,
    topButtons: [
        {
            id: 'donation',
            label: 'Ayudame con un cafecito',
            to: 'https://cafecito.app/poke-collection',
            icon: faCoffee,
            type: 'button'
        }
    ]
}

WithExternalButton.argTypes = {
    ...Primary.argTypes
}
