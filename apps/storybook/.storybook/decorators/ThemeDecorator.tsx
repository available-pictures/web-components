import React from "react";

import { useGlobals } from "storybook/internal/preview-api";

import type { PartialStoryFn } from "storybook/internal/types";

const LIGHT_CLASSNAME = "light";
const DARK_CLASSNAME = "dark";

const DEFAULT_BACKGROUNDS_VALUE = "light";

function useAlwaysBackgrounds() {
  const [{ backgrounds }, setGlobals] = useGlobals();

  React.useEffect(() => {
    if (!backgrounds.value) {
      setGlobals({ backgrounds: { value: DEFAULT_BACKGROUNDS_VALUE } });
    }
  }, [backgrounds, setGlobals]);
}

function useIsDarkBackgrounds() {
  const [{ backgrounds }] = useGlobals();

  return backgrounds.value === "dark";
}

export function ThemeDecorator(Story: PartialStoryFn) {
  const isDarkStory = useIsDarkBackgrounds();

  React.useEffect(() => {
    const root = document.documentElement;

    root.classList.toggle(DARK_CLASSNAME, isDarkStory);
    root.classList.toggle(LIGHT_CLASSNAME, !isDarkStory);
  }, [isDarkStory]);

  useAlwaysBackgrounds();

  return <Story />;
}
