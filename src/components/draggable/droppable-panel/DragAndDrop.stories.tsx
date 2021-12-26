import React, {useState} from 'react';
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
import {ComponentStory, ComponentMeta} from '@storybook/react';

import {DroppablePanel, DroppablePanelProps} from './DroppablePanel';
import {parseArgs} from "../../storybook.utils";
import {DraggableCard} from "../draggable-card/DraggableCard";
import {Card} from "../../card/Card";
import {ConsusTheme} from "../../../styles/theme.interface";
import {Button} from "../../button/Button";
import { Subtitle } from '../../typographic/subtitle/Subtitle';

export default {
    title: 'DragAndDrop',
    component: DroppablePanel,
} as ComponentMeta<typeof DroppablePanel>;

const styles = (theme: ConsusTheme) => ({
    display: 'grid',
    gridGap: theme.spacing.md,

    '.panel': {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(85px, 1fr))',
        gridGap: theme.spacing.sm,
    },

    '.droppable-panel': {

        border: theme.border,
        borderRadius: theme.borderRadius,
        padding: theme.spacing.sm,
        maxWidth: '100%',
        height: 200,

        '.card': {
            height: 'fit-content'
        }
    },

    '.reset-button': {
        width: 'fit-content'
    }
})

const initialTitles = ["Card 1", "Card 2", "Card 3"];

const Template: ComponentStory<typeof DroppablePanel> = (args: DroppablePanelProps) => {
    const [titles, setTitles] = useState(initialTitles);
    const [titlesDropped, setTitlesDropped] = useState([] as string[]);

    const onDrop = (event: any, id: string) => {
        const index = Number(id.split('-')[1]);
        const title = titles[index] as any;

        const titlesDroppedUpdated: string[] = [...titlesDropped];
        if(!titlesDroppedUpdated.includes(title)){
            titlesDroppedUpdated.push(title);
        };

        setTitlesDropped(titlesDroppedUpdated);
    }

    const reset = () => {
        setTitlesDropped([]);
    }

    return <div css={styles}>
        <div className={'panel'}>
            {titles.map((title, i) => <DraggableCard dragId={`draggable-${i}`} key={i}>{title}</DraggableCard>)}
        </div>
        <DroppablePanel {...parseArgs(args)} onDrop={onDrop} className={'panel droppable-panel'}>
            {
                titlesDropped.length > 0 ? titlesDropped.map((titleDropped, i) => <Card className={'card'} key={i}>{titleDropped}</Card>) : (
                    <Subtitle className={'drop-here-text'} color={'fade'}>Drop here</Subtitle>
                )
            }
        </DroppablePanel>
        <Button className={'reset-button'} onClick={reset}>Reset</Button>
    </div>
}

export const Primary = Template.bind({});

Primary.args = {};
