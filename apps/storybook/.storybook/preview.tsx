import { DarkModeDocsContainer } from "@storybook-community/storybook-dark-mode/docs";
import type { Preview } from "@storybook/react-vite";

import { ThemeDecorator } from "./decorators";

import "@available-pictures/ui/styles/index.css";

const preview: Preview = {
  decorators: [ThemeDecorator],
  parameters: {
    docs: {
      container: DarkModeDocsContainer,
    },

    backgrounds: {
      options: {
        light: { name: "Story Light Mode", value: "#eee" },
        dark: { name: "Story Dark Mode", value: "#000" },
      },
    },

    layout: "centered",

    darkMode: {
      current: "dark",
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: "todo",
    },
  },
  initialGlobals: {
    // 👇 Set the initial background color
    backgrounds: { value: "dark" },
  },
};

export default preview;
