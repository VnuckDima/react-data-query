import { isRepo, type SearchItem } from '../types';

interface Props {
  items: SearchItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function SearchResults({ items, selectedId, onSelect }: Props) {
  if (items.length === 0) {
    return <p className="muted">No results.</p>;
  }

  return (
    <ul className="results" aria-label="Search results">
      {items.map((item) => {
        const id = isRepo(item) ? item.full_name : item.login;
        const selected = id === selectedId;
        return (
          <li key={id}>
            <button
              type="button"
              className={`result-item ${selected ? 'selected' : ''}`}
              onClick={() => onSelect(id)}
              aria-pressed={selected}
            >
              <img
                src={isRepo(item) ? item.owner.avatar_url : item.avatar_url}
                alt=""
                className="avatar small"
                loading="lazy"
              />
              <div className="result-body">
                <span className="result-title">
                  {isRepo(item) ? item.full_name : item.login}
                </span>
                <span className="result-meta">
                  {isRepo(item)
                    ? `★ ${item.stargazers_count} · ${item.language ?? 'n/a'}`
                    : item.html_url}
                </span>
                {isRepo(item) && item.description && (
                  <span className="result-desc">{item.description}</span>
                )}
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
