import React from "react";
import { useGlobals } from "storybook/internal/preview-api";
import type { PartialStoryFn } from "storybook/internal/types";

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

    if (isDarkStory) {
      root.classList.add(DARK_CLASSNAME);
    } else {
      root.classList.remove(DARK_CLASSNAME);
    }
  }, [isDarkStory]);

  useAlwaysBackgrounds();

  return <Story />;
}
