"use client";

import * as React from "react";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cn } from "cn";

// AutoTooltipProvider - fully customizable, no external dependencies
export interface AutoTooltipProviderProps extends React.ComponentProps<"div"> {
  /** Delay before showing the tooltip in milliseconds. @default 0 */
  delay?: number;
  /** Grace period before hiding the tooltip in milliseconds. @default 250 */
  grace?: number;
  /** Attribute to get tooltip content from. @default "aria-label" */
  attribute?: string;
  /** Custom selector for tooltip targets. @default "[aria-label]" */
  selector?: string;
  /** Custom render function for tooltip content. Receives the target element. */
  render?: (target: HTMLElement) => React.ReactNode;
  generateKey?: (target: HTMLElement) => React.Key;
  /** Side to position tooltip. @default "top" */
  side?: "top" | "right" | "bottom" | "left";
  /** Distance from trigger. @default 8 */
  offset?: number;
  /** Whether to show arrow. @default true */
  arrow?: boolean;
  /** Props for `TooltipPrimitive.Popup` @default {} */
  popup?: React.ComponentProps<"div">;
}

export function AutoTooltipProvider({
  delay = 0,
  grace = 250,
  attribute = "aria-label",
  selector,
  render,
  generateKey,
  side = "top",
  offset = 8,
  popup = {},
  arrow = true,
  children,
  ...props
}: AutoTooltipProviderProps) {
  const [open, setOpen] = React.useState(false);
  const [target, setTarget] = React.useState<HTMLElement | null>(null);
  const [content, setContent] = React.useState("");

  const activeTarget = React.useRef<HTMLElement | null>(null);
  const tooltipRef = React.useRef<HTMLDivElement | null>(null);
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const showTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const resolvedSelector = selector ?? `[${attribute}]`;

  /**
   * Find a tooltip target belonging exclusively to this provider.
   *
   * Nested providers create their own ownership boundary. Events from
   * their descendants must not be handled by this provider.
   */
  const findTarget = React.useCallback(
    (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) {
        return null;
      }

      const container = containerRef.current;

      if (!container) {
        return null;
      }

      const owner = node.closest<HTMLElement>("[data-auto-tooltip-provider]");

      if (owner !== container) {
        return null;
      }

      const element = node.closest<HTMLElement>(resolvedSelector);

      if (!element || !container.contains(element)) {
        return null;
      }

      // Do not allow a target search to cross a nested provider boundary.
      if (element.closest<HTMLElement>("[data-auto-tooltip-provider]") !== container) {
        return null;
      }

      return element;
    },
    [resolvedSelector],
  );

  const openTooltip = React.useCallback(() => {
    setOpen(true);
  }, []);

  const closeTooltip = React.useCallback(() => {
    setOpen(false);
  }, []);

  const showTooltip = React.useCallback(
    (element: HTMLElement, currentDelay: number = delay) => {
      const value = element.getAttribute(attribute);

      if (!value) {
        return;
      }

      clearTimeout(showTimer.current);
      clearTimeout(hideTimer.current);

      if (activeTarget.current === element && open) {
        return;
      }

      activeTarget.current = element;
      setTarget(element);
      setContent(value);

      if (currentDelay > 0) {
        showTimer.current = setTimeout(openTooltip, currentDelay);
      } else {
        openTooltip();
      }
    },
    [attribute, delay, openTooltip, open],
  );

  const hideTooltip = React.useCallback(() => {
    clearTimeout(showTimer.current);
    clearTimeout(hideTimer.current);

    hideTimer.current = setTimeout(closeTooltip, grace);
  }, [closeTooltip, grace]);

  const handlePointerOver = React.useCallback(
    (event: PointerEvent) => {
      const element = findTarget(event.target);

      if (!element) {
        return;
      }

      const related = event.relatedTarget;

      if (related instanceof Node && element.contains(related)) {
        return;
      }

      showTooltip(element);
    },
    [findTarget, showTooltip],
  );

  const handlePointerOut = React.useCallback(
    (event: PointerEvent) => {
      const element = findTarget(event.target);

      if (!element) {
        return;
      }

      const related = event.relatedTarget;

      if (related instanceof Node && element.contains(related)) {
        return;
      }

      if (related instanceof Node && tooltipRef.current?.contains(related)) {
        return;
      }

      hideTooltip();
    },
    [findTarget, hideTooltip],
  );

  const handleFocusIn = React.useCallback(
    (event: FocusEvent) => {
      const element = findTarget(event.target);

      if (!element) {
        return;
      }

      if (!element.matches(":focus-visible")) {
        return;
      }

      showTooltip(element, 150);
    },
    [findTarget, showTooltip],
  );

  const handleFocusOut = React.useCallback(
    (event: FocusEvent) => {
      const element = findTarget(event.target);

      if (!element) {
        return;
      }

      const related = event.relatedTarget;

      if (related instanceof Node && tooltipRef.current?.contains(related)) {
        return;
      }

      hideTooltip();
    },
    [findTarget, hideTooltip],
  );

  const handlePointerEnter = React.useCallback(() => {
    clearTimeout(hideTimer.current);
  }, []);

  const handlePointerLeave = React.useCallback(() => {
    hideTooltip();
  }, [hideTooltip]);

  const handleAnimationEnd = React.useCallback(
    (event: React.AnimationEvent<HTMLDivElement>) => {
      popup?.onAnimationEnd?.(event);

      if (event.target !== event.currentTarget) {
        return;
      }

      if (open) {
        return;
      }

      setTarget(null);
      activeTarget.current = null;
    },
    [open, popup],
  );

  const handleOpenChange = React.useCallback((nextOpen: boolean) => {
    setOpen(nextOpen);
  }, []);

  React.useEffect(() => {
    const root = containerRef.current;

    if (!root) {
      return;
    }

    root.addEventListener("pointerover", handlePointerOver);
    root.addEventListener("pointerout", handlePointerOut);
    root.addEventListener("focusin", handleFocusIn);
    root.addEventListener("focusout", handleFocusOut);

    return () => {
      clearTimeout(showTimer.current);
      clearTimeout(hideTimer.current);

      root.removeEventListener("pointerover", handlePointerOver);
      root.removeEventListener("pointerout", handlePointerOut);
      root.removeEventListener("focusin", handleFocusIn);
      root.removeEventListener("focusout", handleFocusOut);
    };
  }, [handleFocusIn, handleFocusOut, handlePointerOut, handlePointerOver]);

  const tooltip = React.useMemo(() => {
    if (!target || !render) {
      return content;
    }

    return render(target);
  }, [target, render, content]);

  const key = React.useMemo(() => {
    if (!target) {
      return "";
    }

    if (!generateKey) {
      return target.getAttribute(attribute) ?? "";
    }

    return generateKey(target);
  }, [generateKey, attribute, target]);

  return (
    <div ref={containerRef} data-auto-tooltip-provider data-slot="tooltip-container" {...props}>
      {children}

      <TooltipPrimitive.Root
        key={key}
        data-slot="tooltip"
        open={open}
        onOpenChange={handleOpenChange}
      >
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Positioner
            anchor={target}
            side={side}
            sideOffset={offset}
            className="isolate z-50"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
          >
            <TooltipPrimitive.Popup
              ref={tooltipRef}
              data-slot="tooltip-content"
              {...popup}
              className={cn(
                "z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5",
                "rounded-md bg-foreground px-3 py-1.5 text-xs text-background",
                "data-[side=bottom]:slide-in-from-top-2",
                "data-[side=left]:slide-in-from-right-2",
                "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                "data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0",
                "data-[state=delayed-open]:zoom-in-95 data-open:animate-in data-open:fade-in-0",
                "data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0",
                "data-closed:zoom-out-95",
                popup.className,
              )}
              onAnimationEnd={handleAnimationEnd}
            >
              {tooltip}

              {arrow && (
                <TooltipPrimitive.Arrow
                  className={cn(
                    "z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-xs bg-foreground",
                    "fill-foreground data-[side=bottom]:top-1 data-[side=left]:top-1/2!",
                    "data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2",
                    "data-[side=right]:top-1/2! data-[side=right]:-left-1",
                    "data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5",
                    "data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0",
                    "data-[state=delayed-open]:zoom-in-95",
                    "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                  )}
                />
              )}
            </TooltipPrimitive.Popup>
          </TooltipPrimitive.Positioner>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </div>
  );
}
