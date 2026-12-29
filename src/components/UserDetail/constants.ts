import type { MetaItem } from '@/components/MetaList/MetaList';
import type { UserDetail } from '@/types';
import type { DetailProfileViewModel } from '@/components/DetailProfile/DetailProfile';
import { DETAIL_PANEL_TEXT } from '@/components/constants';

export interface UserDetailViewModel extends DetailProfileViewModel {
  metaItems: MetaItem[];
}

export function getUserDetailViewModel(data: UserDetail): UserDetailViewModel {
  return {
    avatarUrl: data.avatar_url,
    avatarAlt: `${data.login} avatar`,
    title: data.login,
    href: data.html_url,
    subtitle: data.name ?? DETAIL_PANEL_TEXT.noName,
    description: data.bio ?? DETAIL_PANEL_TEXT.noBio,
    metaItems: [
      { label: DETAIL_PANEL_TEXT.publicRepos, value: data.public_repos },
      { label: DETAIL_PANEL_TEXT.followers, value: data.followers },
      { label: DETAIL_PANEL_TEXT.following, value: data.following },
      {
        label: DETAIL_PANEL_TEXT.location,
        value: data.location ?? DETAIL_PANEL_TEXT.noLocation,
      },
    ],
  };
}
