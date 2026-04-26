import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Input } from './Input';
import { Icon } from '../icon/Icon';
import { fontAwesomeToIcon } from '../icon/icon.utils';
import { faCopy, faEnvelope, faUser } from '@fortawesome/free-regular-svg-icons';

const meta: any = {
    title: 'Input/Input',
    component: Input,
    tags: ['autodocs'],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

const copyIcon = <Icon icon={fontAwesomeToIcon(faCopy)} color={'gray.lighten'}/>;

export const Primary: Story = {
    args: {
        value: "I'm a Input",
        rightIcon: copyIcon,
    },
};

export const WithLabel: Story = {
    args: {
        label: 'Email',
        placeholder: 'you@example.com',
    },
};

export const Required: Story = {
    args: {
        label: 'Username',
        required: true,
        placeholder: 'Choose a username',
    },
};

export const WithHelperText: Story = {
    args: {
        label: 'Password',
        helperText: 'Must be at least 8 characters',
        type: 'password',
    },
};

export const WithError: Story = {
    args: {
        label: 'Username',
        value: 'taken_user',
        errorText: 'Username is already taken',
    },
};

export const Disabled: Story = {
    args: {
        label: 'API Key',
        value: 'sk-••••••••',
        disabled: true,
    },
};

export const WithLeftIcon: Story = {
    args: {
        label: 'Email',
        placeholder: 'you@example.com',
        leftIcon: <Icon icon={fontAwesomeToIcon(faEnvelope)} color={'gray.darken'}/>,
    },
};

export const WithRightIcon: Story = {
    args: {
        label: 'Token',
        value: 'sk-abc123',
        rightIcon: copyIcon,
    },
};

export const WithBothIcons: Story = {
    args: {
        label: 'Username',
        placeholder: 'username',
        leftIcon: <Icon icon={fontAwesomeToIcon(faUser)} color={'gray.darken'}/>,
        rightIcon: copyIcon,
    },
};

export const SizeSmall: Story = {
    args: { label: 'Small', size: 'sm', placeholder: 'sm' },
};

export const SizeMedium: Story = {
    args: { label: 'Medium', size: 'md', placeholder: 'md' },
};

export const SizeLarge: Story = {
    args: { label: 'Large', size: 'lg', placeholder: 'lg' },
};

export const Password: Story = {
    args: {
        label: 'Password',
        type: 'password',
        value: 'supersecret',
    },
};

export const PhoneMask: Story = {
    render: (args: any) => {
        const [v, setV] = useState('');
        return (
            <Input
                {...args}
                label="Phone"
                mask="(##) ####-####"
                value={v}
                onChange={(e: any) => setV(e.target.value)}
                helperText={`Value: "${v}"`}
            />
        );
    },
};

export const PhoneMaskRawValue: Story = {
    render: (args: any) => {
        const [v, setV] = useState('');
        return (
            <Input
                {...args}
                label="Phone (rawValue)"
                mask="(##) ####-####"
                rawValue
                value={v}
                onChange={(e: any) => setV(e.target.value)}
                helperText={`Raw value: "${v}"`}
            />
        );
    },
};

export const LicensePlateMask: Story = {
    render: (args: any) => {
        const [v, setV] = useState('');
        return (
            <Input
                {...args}
                label="License Plate"
                mask="AAA-####"
                value={v}
                onChange={(e: any) => setV(e.target.value)}
            />
        );
    },
};

export const FormatOnBlur: Story = {
    render: (args: any) => {
        const [v, setV] = useState('hello world');
        return (
            <Input
                {...args}
                label="Uppercase on blur"
                value={v}
                onChange={(e: any) => setV(e.target.value)}
                format={(val) => val.toUpperCase()}
                helperText="Tab out to format"
            />
        );
    },
};
