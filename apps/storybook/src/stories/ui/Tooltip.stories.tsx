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
        <span style={{ fontWeight: 600 }}>{target.getAttribute("aria-label")}</span>
      )}
    >
      <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", padding: "1rem" }}>
        <button aria-label="Styled tooltip" style={{ padding: "0.5rem 1rem" }}>
          Custom Style
        </button>
        <button aria-label="Another styled tooltip" style={{ padding: "0.5rem 1rem" }}>
          Also Styled
        </button>
      </div>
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

// Icon buttons with tooltips
export const IconButtons: Story = {
  render: () => (
    <AutoTooltipProvider>
      <div style={{ display: "flex", gap: "0.5rem", padding: "1rem" }}>
        <button aria-label="Bold" style={{ padding: "0.5rem" }} title="">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
            <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
          </svg>
        </button>
        <button aria-label="Italic" style={{ padding: "0.5rem" }} title="">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="19" y1="4" x2="10" y2="4" />
            <line x1="14" y1="20" x2="5" y2="20" />
            <line x1="15" y1="4" x2="9" y2="20" />
          </svg>
        </button>
        <button aria-label="Underline" style={{ padding: "0.5rem" }} title="">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 4v6a6 6 0 0 0 12 0V4" />
            <line x1="4" y1="20" x2="20" y2="20" />
          </svg>
        </button>
        <button aria-label="Strikethrough" style={{ padding: "0.5rem" }} title="">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="4" y1="12" x2="20" y2="12" />
            <path d="M19 4H9.5a3.5 3.5 0 0 0 0 7h11a3.5 3.5 0 0 1 0 7H3" />
          </svg>
        </button>
        <button aria-label="Code" style={{ padding: "0.5rem" }} title="">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </button>
      </div>
    </AutoTooltipProvider>
  ),
};
