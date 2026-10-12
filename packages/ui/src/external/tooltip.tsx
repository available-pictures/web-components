"use client";

import * as React from "react";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cn } from "cn";

import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "../core/tooltip";

// Re-export core components
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };

// AutoTooltipProvider - fully customizable, no external dependencies
export interface AutoTooltipProviderProps {
  /** Delay before showing the tooltip in milliseconds. @default 0 */
  delay?: number;
  /** Attribute to get tooltip content from. @default "aria-label" */
  attribute?: string;
  /** Custom selector for tooltip targets. @default "[aria-label]" */
  selector?: string;
  /** Custom render function for tooltip content. Receives (content, shortcut). */
  render?: (target: HTMLElement) => React.ReactNode;
  generateKey?: (target: HTMLElement) => React.Key;
  /** Side to position tooltip. @default "top" */
  side?: "top" | "right" | "bottom" | "left";
  /** Distance from trigger. @default 8 */
  offset?: number;
  /** Custom class for tooltip content. */
  className?: string;
  /** Whether to show arrow. @default true */
  arrow?: boolean;
  /** Children elements to attach tooltips to. */
  children?: React.ReactNode;
}

export function AutoTooltipProvider({
  delay = 0,
  attribute = "aria-label",
  selector,
  render,
  generateKey,
  side = "top",
  offset = 8,
  className,
  arrow = true,
  children,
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

  React.useEffect(() => {
    const root = containerRef.current;

    if (!root) {
      return;
    }

    const find = (node: EventTarget | null): HTMLElement | null => {
      if (!(node instanceof Element)) {
        return null;
      }
      return node.closest<HTMLElement>(resolvedSelector);
    };

    const show = (element: HTMLElement, currentDelay: number = delay) => {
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
        showTimer.current = setTimeout(() => setOpen(true), currentDelay);
      } else {
        setOpen(true);
      }
    };

    const hide = () => {
      clearTimeout(showTimer.current);
      clearTimeout(hideTimer.current);

      hideTimer.current = setTimeout(() => {
        setOpen(false);
        setTarget(null);
        activeTarget.current = null;
      }, 100);
    };

    const onPointerOver = (event: PointerEvent) => {
      const element = find(event.target);
      if (!element) {
        return;
      }

      const related = event.relatedTarget;
      if (related instanceof Node && element.contains(related)) {
        return;
      }

      show(element);
    };

    const onPointerOut = (event: PointerEvent) => {
      const element = find(event.target);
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

      hide();
    };

    const onFocusIn = (event: FocusEvent) => {
      const element = find(event.target);
      if (element instanceof HTMLElement && !element.matches(":focus-visible")) {
        return;
      }
      if (element) {
        show(element, 150);
      }
    };

    const onFocusOut = (event: FocusEvent) => {
      const related = event.relatedTarget;
      if (related instanceof Node && tooltipRef.current?.contains(related)) {
        return;
      }
      hide();
    };

    root.addEventListener("pointerover", onPointerOver);
    root.addEventListener("pointerout", onPointerOut);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);

    return () => {
      clearTimeout(showTimer.current);
      clearTimeout(hideTimer.current);

      root.removeEventListener("pointerover", onPointerOver);
      root.removeEventListener("pointerout", onPointerOut);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [attribute, resolvedSelector, delay, open]);

  const tooltip = React.useMemo(() => {
    if (!target) {
      return content;
    }

    if (!render) {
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
    <div ref={containerRef} data-slot="tooltip-container">
      {children}

      <TooltipPrimitive.Root key={key} data-slot="tooltip" open={open} onOpenChange={setOpen}>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Positioner
            anchor={target}
            side={side}
            sideOffset={offset}
            className="isolate z-50"
            onPointerEnter={() => clearTimeout(hideTimer.current)}
            onPointerLeave={() => {
              setOpen(false);
              setTarget(null);
              activeTarget.current = null;
            }}
          >
            <TooltipPrimitive.Popup
              ref={tooltipRef}
              data-slot="tooltip-content"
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
                className,
              )}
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
