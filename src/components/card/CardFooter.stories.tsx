import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {CardFooter, CardFooterProps} from './CardFooter';
import {parseArgs, routerDecorator, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'CardFooter',
    component: CardFooter,
    decorators: [styledComponentDecorator, routerDecorator],
} as ComponentMeta<typeof CardFooter>;

const Template: ComponentStory<typeof CardFooter> = (args: CardFooterProps) => {
    const theme = useTheme();
    return <div style={{paddingTop: 120}}>
        <CardFooter {...parseArgs(args)} theme={theme}/>
    </div>
}

export const Primary = Template.bind({});

Primary.args = {
    editLink: '/editar',
    editTitle: 'Editar',
    removeTitle: 'Eliminar entidad',
    showRemoveButton: false,
    confirmationRemoveMessage: '¿Estas seguro que queres eliminar la entidad?',
    actionText: 'Ver detalle',
    showActionButton: false,
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
