import {
  createElement,
  type HTMLAttributes,
  type LabelHTMLAttributes,
  type ReactNode,
} from 'react';

type TextTag = 'p' | 'span' | 'strong' | 'label' | 'code';

type Props = (HTMLAttributes<HTMLElement> & LabelHTMLAttributes<HTMLLabelElement>) & {
  as?: TextTag;
  children?: ReactNode;
  htmlFor?: string;
};

export function Text({ as = 'p', children, ...props }: Props) {
  return createElement(as, props, children);
}
