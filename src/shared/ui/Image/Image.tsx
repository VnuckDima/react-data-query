import { createElement, type ImgHTMLAttributes } from 'react';

type Props = ImgHTMLAttributes<HTMLImageElement>;

export function Image(props: Props) {
  return createElement('img', props);
}
