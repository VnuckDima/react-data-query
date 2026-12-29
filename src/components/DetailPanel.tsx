import type { RepoDetail, UserDetail } from '../types';

interface Props {
  mode: 'repositories' | 'users';
  data: RepoDetail | UserDetail | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  onClose: () => void;
}

function isRepoDetail(data: RepoDetail | UserDetail): data is RepoDetail {
  return 'full_name' in data;
}

export function DetailPanel({ mode, data, isLoading, isError, error, onClose }: Props) {
  return (
    <aside className="panel detail-panel" aria-label="Details">
      <div className="panel-header">
        <h2>Details</h2>
        <button type="button" className="ghost" onClick={onClose}>
          Close
        </button>
      </div>

      {!data && !isLoading && !isError && (
        <p className="muted">Select an item to see details.</p>
      )}

      {isLoading && <p className="status">Loading details...</p>}

      {isError && (
        <p className="status error" role="alert">
          Failed to load details: {error?.message ?? 'Unknown error'}
        </p>
      )}

      {data && isRepoDetail(data) && mode === 'repositories' && (
        <div className="detail">
          <div className="detail-title-row">
            <img
              src={data.owner.avatar_url}
              alt={`${data.owner.login} avatar`}
              className="avatar"
            />
            <div>
              <h3>
                <a href={data.html_url} target="_blank" rel="noreferrer">
                  {data.full_name}
                </a>
              </h3>
              <p className="muted">by {data.owner.login}</p>
            </div>
          </div>
          <p>{data.description ?? 'No description.'}</p>
          <dl className="meta">
            <div>
              <dt>Stars</dt>
              <dd>{data.stargazers_count}</dd>
            </div>
            <div>
              <dt>Forks</dt>
              <dd>{data.forks_count}</dd>
            </div>
            <div>
              <dt>Open issues</dt>
              <dd>{data.open_issues_count}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{data.language ?? 'n/a'}</dd>
            </div>
          </dl>
        </div>
      )}

      {data && !isRepoDetail(data) && mode === 'users' && (
        <div className="detail">
          <div className="detail-title-row">
            <img src={data.avatar_url} alt={`${data.login} avatar`} className="avatar" />
            <div>
              <h3>
                <a href={data.html_url} target="_blank" rel="noreferrer">
                  {data.login}
                </a>
              </h3>
              <p className="muted">{data.name ?? 'Name not provided'}</p>
            </div>
          </div>
          <p>{data.bio ?? 'No bio.'}</p>
          <dl className="meta">
            <div>
              <dt>Public repos</dt>
              <dd>{data.public_repos}</dd>
            </div>
            <div>
              <dt>Followers</dt>
              <dd>{data.followers}</dd>
            </div>
            <div>
              <dt>Following</dt>
              <dd>{data.following}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{data.location ?? 'n/a'}</dd>
            </div>
          </dl>
        </div>
      )}
    </aside>
  );
}
