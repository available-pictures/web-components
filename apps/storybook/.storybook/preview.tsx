import { DarkModeDocsContainer } from "@storybook-community/storybook-dark-mode/docs";

import { DirectionDecorator } from "./decorators/DirectionDecorator";
import { ThemeDecorator } from "./decorators/ThemeDecorator";

import type { Preview } from "@storybook/react-vite";

import "@available-pictures/ui/styles/index.css";

const preview: Preview = {
  decorators: [ThemeDecorator, DirectionDecorator],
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
    backgrounds: { value: "dark" },
    direction: { value: "ltr" },
  },

  globalTypes: {
    direction: {
      description: "Text direction",
      defaultValue: "ltr",
      toolbar: {
        icon: "type",
        items: [
          { value: undefined, icon: "refresh", title: "Reset text direction" },
          { value: "ltr", icon: "arrowright", title: "LTR" },
          { value: "rtl", icon: "arrowleft", title: "RTL" },
        ],
      },
    },
  },
};

export default preview;
