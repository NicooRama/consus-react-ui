import type {Meta, StoryObj} from '@storybook/react';
import {Input, InputRightIconContainer} from './Input';
import {Icon} from "../icon/Icon";
import {fontAwesomeToIcon} from "../icon/icon.utils";
import { faCopy } from "@fortawesome/free-regular-svg-icons";

const meta: any = {
    title: 'Input/Input',
    component: Input,
    tags: ['autodocs'],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        value: "I'm a Input",
        rightIcon: <InputRightIconContainer><Icon icon={fontAwesomeToIcon(faCopy)} color={'gray.lighten'}/></InputRightIconContainer>
    },
};
