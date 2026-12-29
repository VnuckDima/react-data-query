import { createElement, type InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement>;

export function Input(props: Props) {
  return createElement('input', props);
}
