import React from "react";

import { type MagneticConfig, type Position, useMagnetic } from "@/ui/hooks/use-magnetic";

type MagneticProps = React.PropsWithChildren<React.ComponentProps<"div"> & Partial<MagneticConfig>>;

const DEFAULT_VALUE: Position = { x: 0, y: 0 };

const generateTransform = (position: Position) => `translate(${position.x}px, ${position.y}px)`;

function Magnetic({
  children,
  mass,
  tension,
  friction,
  offset,
  onMouseMove,
  onMouseLeave,
  ...props
}: MagneticProps) {
  const magnetize = useMagnetic({ mass, tension, friction, offset });
  const [position, setPosition] = React.useState({ x: 0, y: 0 });
  const elementRef = React.useRef<HTMLDivElement>(null);
  const transform = generateTransform(position);

  const onChange = (pos: Position) => {
    const node = elementRef.current;

    if (node) {
      node.style.transform = generateTransform(pos);
    }

    setPosition(pos);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);

    const node = elementRef.current;

    if (!node) {
      return;
    }

    const { clientX, clientY } = e;
    const { height, width, left, top } = node.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);

    magnetize({ x, y }, onChange);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);

    magnetize(DEFAULT_VALUE, onChange);
  };

  if (!children) {
    return null;
  }

  return (
    <div
      data-magnetic
      ref={elementRef}
      className="w-fit h-fit"
      style={{ transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
}

export { Magnetic };
