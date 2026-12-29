import {
  createElement,
  type OptionHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children?: ReactNode;
}

export function Select({ children, ...props }: SelectProps) {
  return createElement('select', props, children);
}

interface OptionProps extends OptionHTMLAttributes<HTMLOptionElement> {
  children?: ReactNode;
}

export function Option({ children, ...props }: OptionProps) {
  return createElement('option', props, children);
}
