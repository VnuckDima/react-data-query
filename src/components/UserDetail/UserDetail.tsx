import type { UserDetail as UserDetailType } from '../../types';
import { DetailProfile } from '../DetailProfile';
import { MetaList } from '../MetaList/MetaList';
import { DETAIL_PANEL_TEXT } from '../constants';
import styles from './UserDetail.module.css';

interface Props {
  data: UserDetailType;
}

export function UserDetail({ data }: Props) {
  return (
    <div className={styles.root}>
      <DetailProfile
        avatarUrl={data.avatar_url}
        avatarAlt={`${data.login} avatar`}
        title={
          <a href={data.html_url} target="_blank" rel="noreferrer">
            {data.login}
          </a>
        }
        subtitle={data.name ?? DETAIL_PANEL_TEXT.noName}
        description={data.bio ?? DETAIL_PANEL_TEXT.noBio}
      >
        <MetaList
          items={[
            { label: DETAIL_PANEL_TEXT.publicRepos, value: data.public_repos },
            { label: DETAIL_PANEL_TEXT.followers, value: data.followers },
            { label: DETAIL_PANEL_TEXT.following, value: data.following },
            {
              label: DETAIL_PANEL_TEXT.location,
              value: data.location ?? DETAIL_PANEL_TEXT.noLocation,
            },
          ]}
        />
      </DetailProfile>
    </div>
  );
}
