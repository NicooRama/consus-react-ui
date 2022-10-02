import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {FormFrame, FormFrameProps} from './FormFrame';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';
import {fontAwesomeToIcon} from "../icon/icon.utils";
import {faUser} from '@fortawesome/free-solid-svg-icons'

export default {
    title: 'FormFrame',
    component: FormFrame,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof FormFrame>;

const Template: ComponentStory<typeof FormFrame> = (args: FormFrameProps) => {
    const theme = useTheme();
    return <FormFrame {...parseArgs(args)} theme={theme}>{args.children}</FormFrame>
}

export const Primary = Template.bind({});

Primary.args = {
    children: <div>
        <div>I'm</div>
        <div>a</div>
        <div>content</div>
    </div>,
    icon: fontAwesomeToIcon(faUser)
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
