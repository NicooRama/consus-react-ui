import React from 'react';

import {ComponentStory, ComponentMeta} from '@storybook/react';

import {VideoFrame, VideoFrameProps} from './VideoFrame';
import {parseArgs, styledComponentDecorator} from "../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'VideoFrame',
    component: VideoFrame,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof VideoFrame>;

const Template: ComponentStory<typeof VideoFrame> = (args: VideoFrameProps) => {
    const theme = useTheme();
    return <VideoFrame {...parseArgs(args)} theme={theme}/>
}

export const Primary = Template.bind({});

Primary.args = {
    videoUrl: 'https://youtube.com/embed/6NDGEh9zWxg?start=537'
};

Primary.argTypes = {
    theme: {
        table: {
            disable: true,
        },
    },
};
