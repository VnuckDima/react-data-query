import { createElement, type ButtonHTMLAttributes, type ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
}

export function Button({ type = 'button', children, ...props }: Props) {
  return createElement('button', { type, ...props }, children);
}
