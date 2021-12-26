import React from 'react';
import {ComponentStory} from '@storybook/react';
import {ToastContainer, toast} from "react-toastify";
import {Button} from "../button/Button";
import {toastContainerConfig} from "./toastContainerConfig";
import {ConsusTheme} from "../../styles/theme.interface";
/** @jsxRuntime classic */
/** @jsx jsx */
import {jsx} from "@emotion/react"
export default {
    title: 'Toast',
    decorators: [(Story: any) => (
        <div>
            <ToastContainer {...toastContainerConfig as any} />
            <Story />
        </div>
    )]
};

const styles = (theme: ConsusTheme) => ({
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fill, minmax(100px, 1fr))`,
    gridGap: theme.spacing.xxs,
})

const Template: ComponentStory<any> = (args) => (
    <div css={styles}>
        <Button onClick={() => toast.success(args.successMsg)}>Success</Button>
        <Button onClick={() => toast.error(args.errorMsg)}>Error</Button>
        <Button onClick={() => toast.warn(args.warnMsg)}>Warning</Button>
        <Button onClick={() => toast.info(args.infoMsg)}>Info</Button>
    </div>
)

export const Primary = Template.bind({});

Primary.args = {
    successMsg: "Success",
    errorMsg: "Error",
    warnMsg: "Warning",
    infoMsg: "Info",
};
