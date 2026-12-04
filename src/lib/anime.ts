"use client";

import {
  animate,
  createScope,
  createTimeline,
  engine,
  spring,
  stagger,
  utils,
  type Scope,
  type ScopeConstructorCallback,
} from "animejs";

export type MotionRef = { current: HTMLElement | SVGElement | null };

export function createMotionScope(
  root: MotionRef,
  setup?: ScopeConstructorCallback,
): Scope {
  const scope = createScope({
    root,
    mediaQueries: {
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
  });

  if (setup) {
    scope.add(setup);
  }

  return scope;
}

export {
  animate,
  createScope,
  createTimeline,
  engine,
  spring,
  stagger,
  utils,
};
