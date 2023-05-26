import {ComponentStory, ComponentMeta} from '@storybook/react';

import {PasswordInput, PasswordInputProps} from './PasswordInput';
import {parseArgs, styledComponentDecorator} from "../../storybook.utils";
import {useTheme} from '@emotion/react';

export default {
    title: 'PasswordInput',
    component: PasswordInput,
    decorators: [styledComponentDecorator],
} as ComponentMeta<typeof PasswordInput>;

const Template: ComponentStory<typeof PasswordInput> = (args: PasswordInputProps) => {
    const theme = useTheme();
    return <PasswordInput theme={theme} {...parseArgs(args)} />
}

export const Primary = Template.bind({});

Primary.args = {
    value: "I'm a Input"
};
