import type { MetaItem } from '@/components/MetaList/MetaList';
import type { RepoDetail } from '@/types';
import type { DetailProfileViewModel } from '@/components/DetailProfile/DetailProfile';
import { DETAIL_PANEL_TEXT } from '@/components/constants';

export interface RepoDetailViewModel extends DetailProfileViewModel {
  metaItems: MetaItem[];
}

export function getRepoDetailViewModel(data: RepoDetail): RepoDetailViewModel {
  return {
    avatarUrl: data.owner.avatar_url,
    avatarAlt: `${data.owner.login} avatar`,
    title: data.full_name,
    href: data.html_url,
    subtitle: `${DETAIL_PANEL_TEXT.byPrefix}${data.owner.login}`,
    description: data.description ?? DETAIL_PANEL_TEXT.noDescription,
    metaItems: [
      { label: DETAIL_PANEL_TEXT.stars, value: data.stargazers_count },
      { label: DETAIL_PANEL_TEXT.forks, value: data.forks_count },
      { label: DETAIL_PANEL_TEXT.openIssues, value: data.open_issues_count },
      {
        label: DETAIL_PANEL_TEXT.language,
        value: data.language ?? DETAIL_PANEL_TEXT.noLanguage,
      },
    ],
  };
}
