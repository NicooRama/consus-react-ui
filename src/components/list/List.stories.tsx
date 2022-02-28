import React, {useState} from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {List, ListProps} from './List';
import {parseArgs} from "../storybook.utils";
import {ListCard} from "../list-card/ListCard";

export default {
    title: 'List',
    component: List,
} as ComponentMeta<typeof List>;

const Template: ComponentStory<typeof List> = (args: ListProps) => (
    <List {...parseArgs(args)} />
)

const CardTemplate: ComponentStory<typeof List> = ((args: ListProps) => {
    const [activeItem, setActiveItem] = useState(null);
    return <List {...parseArgs(args)}
                 activeItem={activeItem}
                 render={(item: any, active: boolean) => <ListCard
                     onClick={() => setActiveItem(item)}
                     active={active}
                 >{item.description}</ListCard>}
    />
})

export const Strings = Template.bind({});
export const Objects = Template.bind({});
export const Paginated = Template.bind({});
export const Cards = CardTemplate.bind({});
export const PaginatedCards = CardTemplate.bind({});

const objectItems = [
    {
        value: 'item1',
        description: 'Item 1',
    },
    {
        value: 'item2',
        description: 'Item 2',
    },
    {
        value: 'item3',
        description: 'Item 3',
    },
    {
        value: 'item4',
        description: 'Item 4',
    },
    {
        value: 'item5',
        description: 'Item 5',
    },
    {
        value: 'item6',
        description: 'Item 6',
    },
    {
        value: 'item7',
        description: 'Item 7',
    },
    {
        value: 'item8',
        description: 'Item 8',
    },
    {
        value: 'item9',
        description: 'Item 9',
    },
    {
        value: 'item10',
        description: 'Item 10',
    },
    {
        value: 'item11',
        description: 'Item 11',
    },
    {
        value: 'item12',
        description: 'Item 12',
    },
]

Strings.args = {
    items: ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"],
    onClick: null,
};

Objects.args = {
    items: objectItems,
    render: 'description',
    onClick: null,
};

Cards.args = {
    items: objectItems,
};

PaginatedCards.args = {
    items: objectItems,
    paginated: true,
};

Paginated.args = {
    items: objectItems,
    paginated: true,
    render: 'description',
    onClick: null,
};
