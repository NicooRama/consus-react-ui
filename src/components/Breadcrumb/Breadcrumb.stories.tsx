import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { Breadcrumb } from './Breadcrumb';

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { link: '/', label: 'Home' },
      { link: '/products', label: 'Products' },
      { link: '/products/electronics', label: 'Electronics' },
    ],
    title: 'Smartphones',
  },
};

export const ShortBreadcrumb: Story = {
  args: {
    items: [
      { link: '/', label: 'Home' },
    ],
    title: 'Dashboard',
  },
};

export const LongBreadcrumb: Story = {
  args: {
    items: [
      { link: '/', label: 'Home' },
      { link: '/shop', label: 'Shop' },
      { link: '/shop/categories', label: 'Categories' },
      { link: '/shop/categories/electronics', label: 'Electronics' },
      { link: '/shop/categories/electronics/phones', label: 'Phones' },
      { link: '/shop/categories/electronics/phones/smartphones', label: 'Smartphones' },
    ],
    title: 'iPhone 15 Pro',
  },
};

export const NoItems: Story = {
  args: {
    items: [],
    title: 'Current Page',
  },
};
