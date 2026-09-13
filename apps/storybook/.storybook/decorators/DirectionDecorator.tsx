import React from "react";

import { DirectionProvider } from "@available-pictures/ui/direction";
import { useGlobals } from "storybook/internal/preview-api";

import type { PartialStoryFn } from "storybook/internal/types";

const DEFAULT_DIRECTION = "ltr";

export function DirectionDecorator(Story: PartialStoryFn) {
  const [{ direction: dir }] = useGlobals();
  const direction = (typeof dir === "object" ? dir.value : dir) || DEFAULT_DIRECTION;

  React.useEffect(() => {
    const root = document.documentElement;

    root.dir = direction;
  }, [direction]);

  return (
    <DirectionProvider direction={direction}>
      <Story />
    </DirectionProvider>
  );
}
