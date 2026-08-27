import React from "react";

type Position = { x: number; y: number };

type Offset =
  | number
  | Partial<{ top: number; right: number; bottom: number; left: number }>;

type MagneticConfig = {
  mass: number;
  tension: number;
  friction: number;
  offset: Offset | undefined;
};

const DEFAULT_MAGNETIC_CONFIG: MagneticConfig = {
  mass: 1,
  tension: 200,
  friction: 20,
  offset: undefined,
};

const THRESHOLD = 0.01;

function clampValue(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function clampPosition(
  position: Position,
  offset: Offset | undefined,
): Position {
  if (offset === undefined) {
    return position;
  }

  if (typeof offset === "number") {
    return {
      x: clampValue(position.x, -offset, offset),
      y: clampValue(position.y, -offset, offset),
    };
  }

  return {
    x: clampValue(
      position.x,
      -(offset.left ?? Infinity),
      offset.right ?? Infinity,
    ),
    y: clampValue(
      position.y,
      -(offset.top ?? Infinity),
      offset.bottom ?? Infinity,
    ),
  };
}

function useMagnetic(config: Partial<MagneticConfig> = {}) {
  const position = React.useRef({ x: 0, y: 0 });
  const target = React.useRef({ x: 0, y: 0 });
  const velocity = React.useRef({ x: 0, y: 0 });
  const rafId = React.useRef(0);
  const lastTime = React.useRef(0);
  const callback = React.useRef<((position: Position) => void) | null>(null);
  const isActive = React.useRef(false);
  const stepRef = React.useRef<((time: number) => void) | null>(null);
  const {
    mass = DEFAULT_MAGNETIC_CONFIG.mass,
    tension = DEFAULT_MAGNETIC_CONFIG.tension,
    friction = DEFAULT_MAGNETIC_CONFIG.friction,
    offset = DEFAULT_MAGNETIC_CONFIG.offset,
  } = config;

  const stop = React.useCallback(() => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
      rafId.current = 0;
    }
    isActive.current = false;
  }, []);

  React.useEffect(() => {
    stepRef.current = (time: number) => {
      const dt = lastTime.current
        ? Math.min((time - lastTime.current) / 1000, 0.064)
        : 0.016;
      lastTime.current = time;

      const dx = target.current.x - position.current.x;
      const dy = target.current.y - position.current.y;

      const ax = (tension * dx - friction * velocity.current.x) / mass;
      const ay = (tension * dy - friction * velocity.current.y) / mass;

      velocity.current.x += ax * dt;
      velocity.current.y += ay * dt;
      position.current.x += velocity.current.x * dt;
      position.current.y += velocity.current.y * dt;

      const settled =
        Math.abs(dx) < THRESHOLD &&
        Math.abs(dy) < THRESHOLD &&
        Math.abs(velocity.current.x) < THRESHOLD &&
        Math.abs(velocity.current.y) < THRESHOLD;

      if (settled) {
        position.current.x = target.current.x;
        position.current.y = target.current.y;
        velocity.current.x = 0;
        velocity.current.y = 0;
        callback.current?.({ x: position.current.x, y: position.current.y });
        stop();
        return;
      }

      callback.current?.({ x: position.current.x, y: position.current.y });
      rafId.current = requestAnimationFrame(stepRef.current!);
    };

    return stop;
  }, [mass, tension, friction, stop]);

  const start = React.useCallback(
    (to: Position, onChange?: typeof callback.current) => {
      target.current = clampPosition(to, offset);
      lastTime.current = 0;
      if (onChange) {
        callback.current = onChange;
      }

      if (!isActive.current) {
        isActive.current = true;
        rafId.current = requestAnimationFrame(stepRef.current!);
      }
    },
    [offset],
  );

  return start;
}

export type { MagneticConfig, Position, Offset };
export { useMagnetic };
