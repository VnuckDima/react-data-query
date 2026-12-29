import { createElement, type AnchorHTMLAttributes, type ReactNode } from 'react';

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children?: ReactNode;
}

export function Link({ children, ...props }: Props) {
  return createElement('a', props, children);
}
