import { Kbd } from "@available-pictures/ui/kbd";
import {
  AutoTooltipProvider,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@available-pictures/ui/tooltip";

import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<typeof AutoTooltipProvider> = {
  title: "External/Tooltip",
  component: AutoTooltipProvider,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "AutoTooltipProvider is a fully customizable tooltip component that automatically attaches to elements with `aria-label` attribute within its children. It supports custom selectors, render functions, positioning, and more. By default, it only listens to events within its children.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    delay: {
      control: "number",
      description: "Delay before showing the tooltip in milliseconds",
      defaultValue: 0,
    },
    side: {
      control: "select",
      options: ["top", "right", "bottom", "left", "inline-end", "inline-start"],
      description: "Side to position tooltip",
      defaultValue: "top",
    },
    offset: {
      control: "number",
      description: "Distance from trigger",
      defaultValue: 8,
    },
    arrow: {
      control: "boolean",
      description: "Whether to show arrow",
      defaultValue: true,
    },
    selector: {
      control: "text",
      description: "Custom selector for tooltip targets",
      defaultValue: "[aria-label]",
    },
    attribute: {
      control: "text",
      description: "Attribute configuration for tooltip content",
      defaultValue: { label: "aria-label", keyshortcuts: "aria-keyshortcuts" },
    },
    render: {
      control: false,
      description: "Custom render function for tooltip content",
    },
    className: {
      control: "text",
      description: "Custom class for tooltip content",
    },
    children: {
      control: false,
      description: "Children elements to attach tooltips to",
    },
  },
};

export default meta;
type Story = StoryObj<typeof AutoTooltipProvider>;

// Basic tooltip example
export const Default: Story = {
  render: () => (
    <AutoTooltipProvider>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "1rem" }}>
        <button aria-label="Save changes" style={{ padding: "0.5rem 1rem" }}>
          Save
        </button>
        <button aria-label="Delete item" style={{ padding: "0.5rem 1rem" }}>
          Delete
        </button>
        <button aria-label="Edit profile" style={{ padding: "0.5rem 1rem" }}>
          Edit
        </button>
        <a href="/" aria-label="Link to Main (/)" style={{ padding: "0.5rem 1rem" }}>
          Link
        </a>
      </div>
    </AutoTooltipProvider>
  ),
};

// Custom render function with shortcuts
export const CustomRender: Story = {
  render: () => (
    <AutoTooltipProvider
      render={(target) => {
        const content = target.getAttribute("aria-label");
        const kbd = target.getAttribute("aria-keyshortcuts");

        return (
          <>
            {content}
            {kbd && <Kbd>{kbd}</Kbd>}
          </>
        );
      }}
    >
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "1rem" }}>
        <button
          aria-label="Bold text"
          aria-keyshortcuts="Control+B"
          style={{ padding: "0.5rem 1rem" }}
        >
          Bold
        </button>
        <button
          aria-label="Italic text"
          aria-keyshortcuts="Control+I"
          style={{ padding: "0.5rem 1rem" }}
        >
          Italic
        </button>
        <button
          aria-label="Underline text"
          aria-keyshortcuts="Control+U"
          style={{ padding: "0.5rem 1rem" }}
        >
          Underline
        </button>
      </div>
    </AutoTooltipProvider>
  ),
};

// Different positions
export const Positions: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        gap: "2rem",
        padding: "3rem",
      }}
    >
      <AutoTooltipProvider side="left" offset={8}>
        <button aria-label="Left tooltip" style={{ padding: "0.5rem 1rem" }}>
          Left
        </button>
      </AutoTooltipProvider>
      <AutoTooltipProvider side="top" offset={8}>
        <button aria-label="Top tooltip" style={{ padding: "0.5rem 1rem" }}>
          Top
        </button>
      </AutoTooltipProvider>
      <AutoTooltipProvider side="bottom" offset={8}>
        <button aria-label="Bottom tooltip" style={{ padding: "0.5rem 1rem" }}>
          Bottom
        </button>
      </AutoTooltipProvider>
      <AutoTooltipProvider side="right" offset={8}>
        <button aria-label="Right tooltip" style={{ padding: "0.5rem 1rem" }}>
          Right
        </button>
      </AutoTooltipProvider>
    </div>
  ),
};

// With delay
export const WithDelay: Story = {
  render: () => (
    <AutoTooltipProvider delay={500}>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "1rem" }}>
        <button aria-label="This tooltip appears after 500ms" style={{ padding: "0.5rem 1rem" }}>
          Hover me (500ms delay)
        </button>
      </div>
    </AutoTooltipProvider>
  ),
};

// Without arrow
export const NoArrow: Story = {
  render: () => (
    <AutoTooltipProvider arrow={false}>
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "1rem" }}>
        <button aria-label="Tooltip without arrow" style={{ padding: "0.5rem 1rem" }}>
          No Arrow
        </button>
      </div>
    </AutoTooltipProvider>
  ),
};

// Custom selector
export const CustomSelector: Story = {
  render: () => (
    <AutoTooltipProvider selector="[data-tooltip]" attribute="data-tooltip">
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "1rem" }}>
        <button data-tooltip="Custom attribute tooltip" style={{ padding: "0.5rem 1rem" }}>
          Custom Selector
        </button>
        <span
          data-tooltip="Works on any element"
          style={{ padding: "0.5rem 1rem", border: "1px solid #ccc" }}
        >
          Span Element
        </span>
        <div
          data-tooltip="Even on divs"
          style={{ padding: "0.5rem 1rem", border: "1px solid #ccc" }}
        >
          Div Element
        </div>
      </div>
    </AutoTooltipProvider>
  ),
};

// Custom className
export const CustomStyling: Story = {
  render: () => (
    <AutoTooltipProvider
      className="bg-primary text-primary-foreground shadow-lg"
      render={(target) => (
        <span style={{ fontWeight: 600, textDecoration: "underline" }}>
          {target.getAttribute("aria-label")}
        </span>
      )}
    >
      <button aria-label="Styled tooltip" style={{ padding: "0.5rem 1rem" }}>
        Custom Style
      </button>
    </AutoTooltipProvider>
  ),
};

// Core Tooltip components usage
export const CoreComponents: Story = {
  render: () => (
    <TooltipProvider>
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", padding: "2rem" }}>
        <Tooltip>
          <TooltipTrigger>
            <button style={{ padding: "0.5rem 1rem" }}>Hover me</button>
          </TooltipTrigger>
          <TooltipContent side="top">
            <p>This uses the core Tooltip components</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger>
            <button style={{ padding: "0.5rem 1rem" }}>With arrow</button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>Bottom with default arrow</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger>
            <button style={{ padding: "0.5rem 1rem" }}>Right side</button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>Tooltip on the right</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
};

// Tooltips with different props
export const NestedProviders: Story = {
  render: () => (
    <AutoTooltipProvider delay={0} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span aria-label="Level 1">Level 1 without delay</span>
      <AutoTooltipProvider
        delay={500}
        grace={500}
        style={{ display: "flex", flexDirection: "column", gap: 8 }}
      >
        <span aria-label="Level 2">Level 2 with delay 500ms</span>
        <AutoTooltipProvider
          delay={2000}
          grace={2000}
          style={{ display: "flex", flexDirection: "column", gap: 8 }}
        >
          <span aria-label="Level 3">Level 3 with delay 2000ms</span>
        </AutoTooltipProvider>
      </AutoTooltipProvider>
    </AutoTooltipProvider>
  ),
};
