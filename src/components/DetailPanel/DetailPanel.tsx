import { lazy, Suspense } from 'react';
import type { Detail, SearchMode } from '@/types';
import { Panel } from '@/components/Panel/Panel';
import { StatusMessage } from '@/components/StatusMessage/StatusMessage';
import { LoadingIndicator } from '@/components/LoadingIndicator/LoadingIndicator';
import { DETAIL_PANEL_TEXT } from '@/components/constants';
import styles from './DetailPanel.module.css';

const RepoDetail = lazy(async () => {
  const module = await import('@/components/RepoDetail');
  return { default: module.RepoDetail };
});

const UserDetail = lazy(async () => {
  const module = await import('@/components/UserDetail');
  return { default: module.UserDetail };
});

interface Props {
  mode: SearchMode;
  data: Detail | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  onClose: () => void;
}

type RepoDetailData = Extract<Detail, { full_name: string }>;
type UserDetailData = Exclude<Detail, RepoDetailData>;

function isRepoDetail(data: Detail): data is RepoDetailData {
  return 'full_name' in data;
}

export function DetailPanel({ mode, data, isLoading, isError, error, onClose }: Props) {
  const showPlaceholder = !data && !isLoading && !isError;
  const repoDetail: RepoDetailData | null = data && isRepoDetail(data) ? data : null;
  const userDetail: UserDetailData | null =
    data && !isRepoDetail(data) ? (data as UserDetailData) : null;

  return (
    <Panel as="aside" ariaLabel={DETAIL_PANEL_TEXT.ariaLabel} className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>{DETAIL_PANEL_TEXT.title}</h2>
        <button type="button" className={styles.close} onClick={onClose}>
          {DETAIL_PANEL_TEXT.close}
        </button>
      </div>

      {showPlaceholder && (
        <StatusMessage tone="muted">{DETAIL_PANEL_TEXT.placeholder}</StatusMessage>
      )}
      {isLoading && <LoadingIndicator label={DETAIL_PANEL_TEXT.loading} />}
      {isError && (
        <StatusMessage tone="error" role="alert">
          {DETAIL_PANEL_TEXT.errorPrefix}
          {error?.message ?? DETAIL_PANEL_TEXT.unknownError}
        </StatusMessage>
      )}
      <Suspense fallback={<LoadingIndicator label={DETAIL_PANEL_TEXT.loading} />}>
        {mode === 'repositories' && repoDetail && <RepoDetail data={repoDetail} />}
        {mode === 'users' && userDetail && <UserDetail data={userDetail} />}
      </Suspense>
    </Panel>
  );
}
