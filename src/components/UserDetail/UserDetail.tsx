import type { UserDetail as UserDetailType } from '@/types';
import { DetailProfile } from '@/components/DetailProfile';
import { MetaList } from '@/components/MetaList/MetaList';
import { getUserDetailViewModel } from './constants';
import { Box } from '@/shared/ui';
import styles from './UserDetail.module.css';

interface Props {
  data: UserDetailType;
}

export function UserDetail({ data }: Props) {
  const view = getUserDetailViewModel(data);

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
