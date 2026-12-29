import { createElement, type FormHTMLAttributes, type ReactNode } from 'react';

interface Props extends FormHTMLAttributes<HTMLFormElement> {
  children?: ReactNode;
}

export function Form({ children, ...props }: Props) {
  return createElement('form', props, children);
}
