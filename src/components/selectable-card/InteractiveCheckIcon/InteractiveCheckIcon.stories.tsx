import type {Meta, StoryObj} from '@storybook/react';
import { InteractiveCheckIcon } from './InteractiveCheckIcon';

const meta: any = {
    title: 'Card/InteractiveCheckIcon',
    component: InteractiveCheckIcon,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div style={{width: 25, height: 25, position: 'relative'}}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof InteractiveCheckIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        active: true,
    },
};
