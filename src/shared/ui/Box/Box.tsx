import { createElement, type HTMLAttributes, type ReactNode } from 'react';

type BoxTag =
  | 'div'
  | 'section'
  | 'main'
  | 'header'
  | 'footer'
  | 'aside'
  | 'nav'
  | 'ul'
  | 'li'
  | 'dl'
  | 'dt'
  | 'dd';

interface Props extends HTMLAttributes<HTMLElement> {
  as?: BoxTag;
  children?: ReactNode;
}

export function Box({ as = 'div', children, ...props }: Props) {
  return createElement(as, props, children);
}
