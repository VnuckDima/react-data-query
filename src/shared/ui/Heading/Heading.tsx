import { createElement, type HTMLAttributes, type ReactNode } from 'react';

type HeadingTag = 'h1' | 'h2' | 'h3';

interface Props extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  children?: ReactNode;
}

export function Heading({ as = 'h2', children, ...props }: Props) {
  return createElement(as, props, children);
}
