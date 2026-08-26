import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowRight, ChevronDown, Plus, Trash2 } from "lucide-react";
import { fn } from "storybook/test";
import { expect, userEvent, within } from "storybook/test";

import { Button } from "@available-pictures/ui/button";

const meta = {
  title: "Core/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    onClick: {
      description: "Click handler",
      action: true,
      table: { disable: true },
    },
    onMouseEnter: {
      description: "Pointer enter handler",
      action: true,
      table: { disable: true },
    },
    onMouseLeave: {
      description: "Pointer leave handler",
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
      description: "Visual style of the button",
      control: "select",
      options: [
        "default",
        "outline",
        "secondary",
        "ghost",
        "destructive",
        "link",
      ],
      table: { defaultValue: { summary: "default" } },
    },
    size: {
      description: "Size preset of the button",
      control: "select",
      options: [
        "default",
        "xs",
        "sm",
        "lg",
        "icon",
        "icon-xs",
        "icon-sm",
        "icon-lg",
      ],
      table: { defaultValue: { summary: "default" } },
    },
    disabled: {
      description: "Disable all interactivity",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    loading: {
      description: "Show loading spinner inside the button",
      control: "boolean",
      table: { defaultValue: { summary: "false" } },
    },
    children: {
      description: "Button label / content",
      control: "text",
    },
  },
  args: {
    variant: "default",
    size: "default",
    children: "Button",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** All controls exposed — change variant/size/disabled live. */
export const Playground: Story = {
  args: {
    onClick: fn(),
    onMouseEnter: fn(),
    onMouseLeave: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /button/i });

    await userEvent.click(button);
    await expect(button).toHaveTextContent("Button");
    await userEvent.tab();
  },
};

/** Every visual variant side by side. */
export const Variants: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Button {...args} variant="default">
        Default
      </Button>
      <Button {...args} variant="outline">
        Outline
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
      <Button {...args} variant="destructive">
        Destructive
      </Button>
      <Button {...args} variant="link">
        Link
      </Button>
    </div>
  ),
};

/** Every size preset, including the square icon-only sizes. */
export const Sizes: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 12,
      }}
    >
      <Button {...args} size="xs">
        XS
      </Button>
      <Button {...args} size="sm">
        SM
      </Button>
      <Button {...args} size="default">
        Default
      </Button>
      <Button {...args} size="lg">
        LG
      </Button>
      <Button {...args} size="icon-xs" aria-label="Add">
        <Plus />
      </Button>
      <Button {...args} size="icon-sm" aria-label="Add">
        <Plus />
      </Button>
      <Button {...args} size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button {...args} size="icon-lg" aria-label="Add">
        <Plus />
      </Button>
    </div>
  ),
};

/** Buttons composed with leading/trailing icons. */
export const WithIcons: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Button {...args} size="icon" aria-label="Add">
        <Plus />
      </Button>
      <Button {...args}>
        <Plus data-icon="inline-start" /> Add
      </Button>
      <Button {...args} size="icon" variant="outline" aria-label="Right">
        <ArrowRight />
      </Button>
      <Button {...args} variant="outline">
        <ArrowRight data-icon="inline-start" /> Next
      </Button>
      <Button {...args} size="icon" variant="secondary" aria-label="Down">
        <ChevronDown />
      </Button>
      <Button {...args} variant="secondary">
        More <ChevronDown data-icon="inline-end" />
      </Button>
      <Button {...args} size="icon" variant="destructive" aria-label="Delete">
        <Trash2 />
      </Button>
      <Button {...args} variant="destructive">
        <Trash2 data-icon="inline-start" /> Delete
      </Button>
    </div>
  ),
};

/** Disabled state across all variants. */
export const Disabled: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");

    for (const button of buttons) {
      await expect(button).toBeDisabled();
    }
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Button {...args} disabled>
        Default
      </Button>
      <Button {...args} variant="outline" disabled>
        Outline
      </Button>
      <Button {...args} variant="secondary" disabled>
        Secondary
      </Button>
      <Button {...args} variant="ghost" disabled>
        Ghost
      </Button>
      <Button {...args} variant="destructive" disabled>
        Destructive
      </Button>
      <Button {...args} variant="link" disabled>
        Link
      </Button>
    </div>
  ),
};

/** Destructive emphasis — good default for irreversible actions. */
export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Delete account",
    onClick: fn(),
  },
};

/** Base UI's `render` prop lets the button render as a real <a>. */
export const AsAnchor: Story = {
  args: {
    variant: "link",
    children: "Go to docs",
    onClick: fn(),
  },
  render: (args) => (
    <Button
      {...args}
      render={
        <a href="https://storybook.js.org" target="_blank" rel="noreferrer" />
      }
    >
      Go to docs
    </Button>
  ),
};

export const AsLink: Story = {
  render: (args) => <Button {...args} render={<a href="#link">Open Link</a>} />,
};

/** Loading state with inline spinner. */
export const Loading: Story = {
  args: {
    loading: true,
    children: "Generating",
  },
  render: (args) => (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        alignItems: "center",
      }}
    >
      <Button {...args} variant="outline">
        Generating
      </Button>
      <Button {...args} variant="secondary">
        Downloading
      </Button>
    </div>
  ),
};
