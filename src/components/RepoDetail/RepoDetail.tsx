import type { RepoDetail as RepoDetailType } from '../../types';
import { DetailProfile } from '../DetailProfile';
import { MetaList } from '../MetaList/MetaList';
import { DETAIL_PANEL_TEXT } from '../constants';
import styles from './RepoDetail.module.css';

interface Props {
  data: RepoDetailType;
}

export function RepoDetail({ data }: Props) {
  return (
    <div className={styles.root}>
      <DetailProfile
        avatarUrl={data.owner.avatar_url}
        avatarAlt={`${data.owner.login} avatar`}
        title={
          <a href={data.html_url} target="_blank" rel="noreferrer">
            {data.full_name}
          </a>
        }
        subtitle={`${DETAIL_PANEL_TEXT.byPrefix}${data.owner.login}`}
        description={data.description ?? DETAIL_PANEL_TEXT.noDescription}
      >
        <MetaList
          items={[
            { label: DETAIL_PANEL_TEXT.stars, value: data.stargazers_count },
            { label: DETAIL_PANEL_TEXT.forks, value: data.forks_count },
            { label: DETAIL_PANEL_TEXT.openIssues, value: data.open_issues_count },
            {
              label: DETAIL_PANEL_TEXT.language,
              value: data.language ?? DETAIL_PANEL_TEXT.noLanguage,
            },
          ]}
        />
      </DetailProfile>
    </div>
  );
}
