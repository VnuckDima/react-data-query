import type {
  RepoDetail as RepoDetailType,
  UserDetail as UserDetailType,
} from '../../types';
import { Panel } from '../Panel/Panel';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import { RepoDetail } from '../RepoDetail';
import { UserDetail } from '../UserDetail';
import { DETAIL_PANEL_TEXT } from '../constants';
import styles from './DetailPanel.module.css';

interface Props {
  mode: 'repositories' | 'users';
  data: RepoDetailType | UserDetailType | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  onClose: () => void;
}

function isRepoDetail(data: RepoDetailType | UserDetailType): data is RepoDetailType {
  return 'full_name' in data;
}

export function DetailPanel({ mode, data, isLoading, isError, error, onClose }: Props) {
  const showPlaceholder = !data && !isLoading && !isError;
  const showRepo = data && isRepoDetail(data) && mode === 'repositories';
  const showUser = data && !isRepoDetail(data) && mode === 'users';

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
      {isLoading && <StatusMessage>{DETAIL_PANEL_TEXT.loading}</StatusMessage>}
      {isError && (
        <StatusMessage tone="error" role="alert">
          {DETAIL_PANEL_TEXT.errorPrefix}
          {error?.message ?? DETAIL_PANEL_TEXT.unknownError}
        </StatusMessage>
      )}
      {showRepo && <RepoDetail data={data} />}
      {showUser && <UserDetail data={data} />}
    </Panel>
  );
}
