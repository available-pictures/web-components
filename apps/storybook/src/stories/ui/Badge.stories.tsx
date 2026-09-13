import { Badge } from "@available-pictures/ui/badge";
import { ArrowRight, ArrowUpRightIcon, Trash2 } from "lucide-react";
import { fn } from "storybook/test";
import { expect, userEvent, within } from "storybook/test";

import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Core/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    onClick: {
      description: "Click handler",
      action: true,
      table: { disable: true },
    },
    onFocus: {
      description: "Focus handler",
      action: true,
      table: { disable: true },
    },
    onBlur: {
      description: "Blur handler",
      action: true,
      table: { disable: true },
    },
    variant: {
      description: "Visual style of the badge",
      control: "select",
      options: ["default", "secondary", "destructive", "outline", "ghost"],
      table: { defaultValue: { summary: "default" } },
    },
    children: {
      description: "Badge label / content",
      control: "text",
    },
  },
  args: {
    variant: "default",
    children: "Badge",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

/** All controls exposed — change variant live. */
export const Playground: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText("Badge");

    await userEvent.click(badge);
    await expect(badge).toHaveTextContent("Badge");
    await userEvent.tab();
  },
};

/** Every visual variant side by side. */
export const Variants: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Badge {...args} variant="default">
        Default
      </Badge>
      <Badge {...args} variant="secondary">
        Secondary
      </Badge>
      <Badge {...args} variant="destructive">
        Destructive
      </Badge>
      <Badge {...args} variant="outline">
        Outline
      </Badge>
      <Badge {...args} variant="ghost">
        Ghost
      </Badge>
    </div>
  ),
};

export const AsLink: Story = {
  args: {
    onClick: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  render: (args) => (
    <Badge
      {...args}
      render={
        <a href="#link">
          Open Link <ArrowUpRightIcon data-icon="inline-end" />
        </a>
      }
    />
  ),
};

/** Badge composed with leading/trailing icons. */
export const WithIcons: Story = {
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Badge {...args} variant="default">
        New
      </Badge>
      <Badge {...args} variant="destructive">
        <Trash2 />
        Delete
      </Badge>
      <Badge {...args} variant="secondary">
        <ArrowRight />
        Next
      </Badge>
    </div>
  ),
};
