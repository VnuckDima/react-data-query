export const AVATAR_DISPLAY_SIZE = {
  md: 48,
  sm: 36,
} as const;

export const AVATAR_REQUEST_SIZE = {
  md: 96,
  sm: 72,
} as const;

export type AvatarSize = keyof typeof AVATAR_DISPLAY_SIZE;

export function getAvatarDisplaySize(size: AvatarSize): number {
  return AVATAR_DISPLAY_SIZE[size];
}

export function getAvatarRequestSize(size: AvatarSize): number {
  return AVATAR_REQUEST_SIZE[size];
}

export function withAvatarSize(url: string, size: number): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('s', String(size));
    return parsed.toString();
  } catch {
    return url;
  }
}
