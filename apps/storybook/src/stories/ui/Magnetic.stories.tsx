import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@available-pictures/ui/button";
import { Magnetic } from "@available-pictures/ui/magnetic";

const meta = {
  title: "External/Magnetic",
  component: Magnetic,
  tags: ["autodocs"],
  argTypes: {
    mass: {
      description: "Mass of the spring (higher = slower, heavier feel)",
      control: { type: "number", min: 0.1, max: 5, step: 0.1 },
      table: { defaultValue: { summary: "1" } },
    },
    tension: {
      description: "Stiffness of the spring (higher = snappier)",
      control: { type: "number", min: 50, max: 500, step: 10 },
      table: { defaultValue: { summary: "200" } },
    },
    friction: {
      description: "Damping (higher = less overshoot)",
      control: { type: "number", min: 5, max: 50, step: 1 },
      table: { defaultValue: { summary: "20" } },
    },
    offset: {
      description:
        "Max offset in pixels (number for all sides, or object for per-side)",
      control: "object",
    },
    children: {
      description: "Content inside the magnetic wrapper",
      control: "text",
    },
  },
  args: {
    children: "Hover me",
    mass: 1,
    tension: 200,
    friction: 20,
  },
} satisfies Meta<typeof Magnetic>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Interactive playground — tune mass/tension/friction/offset live. */
export const Playground: Story = {
  args: {
    children: "Hover me",
  },
};

/** Uniform offset — 30px max in all directions. */
export const UniformOffset: Story = {
  args: {
    children: "Symmetric",
    offset: 10,
  },
  argTypes: {
    offset: {
      control: "number",
    },
  },
};

/** Per-side offset — asymmetric limits. */
export const PerSideOffset: Story = {
  args: {
    children: "Asymmetric",
    offset: { top: 25, right: 50, bottom: 5, left: 10 },
  },
};

/** Default settings — no offset limit. */
export const Default: Story = {
  args: {
    children: "No limit",
  },
};

/** Heavy spring — slow, weighty motion. */
export const Heavy: Story = {
  args: {
    mass: 3,
    tension: 100,
    friction: 15,
    children: "Heavy & Slow",
  },
};

/** Snappy spring — fast, tight response. */
export const Snappy: Story = {
  args: {
    mass: 0.5,
    tension: 400,
    friction: 30,
    children: "Snappy",
  },
};

/** Loose spring — bouncy with visible overshoot. */
export const Bouncy: Story = {
  args: {
    mass: 0.8,
    tension: 300,
    friction: 8,
    children: "Bouncy!",
  },
};

/** Magnetic wrapping a component element. */
export const WithComponent: Story = {
  args: {
    children: <Button>Component</Button>,
  },
  argTypes: {
    children: {
      table: { disable: true },
    },
  },
};
