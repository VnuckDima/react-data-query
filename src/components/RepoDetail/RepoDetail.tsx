import type { RepoDetail as RepoDetailType } from '@/types';
import { DetailProfile } from '@/components/DetailProfile';
import { MetaList } from '@/components/MetaList/MetaList';
import { getRepoDetailViewModel } from './constants';
import { Box } from '@/shared/ui';
import styles from './RepoDetail.module.css';

interface Props {
  data: RepoDetailType;
}

export function RepoDetail({ data }: Props) {
  const view = getRepoDetailViewModel(data);

  return (
    <Box className={styles.root}>
      <DetailProfile
        avatarUrl={view.avatarUrl}
        avatarAlt={view.avatarAlt}
        title={view.title}
        href={view.href}
        subtitle={view.subtitle}
        description={view.description}
      >
        <MetaList items={view.metaItems} />
      </DetailProfile>
    </Box>
  );
}
