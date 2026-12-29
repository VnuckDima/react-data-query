import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SearchResults } from '../components/SearchResults/SearchResults';
import { DetailPanel } from '../components/DetailPanel/DetailPanel';

describe('SearchResults', () => {
  it('renders empty state', () => {
    render(<SearchResults items={[]} selectedId={null} onSelect={() => {}} />);
    expect(screen.getByText('No results.')).toBeInTheDocument();
  });
});

describe('DetailPanel', () => {
  it('renders placeholder when nothing selected', () => {
    render(
      <DetailPanel
        mode="repositories"
        data={undefined}
        isLoading={false}
        isError={false}
        error={null}
        onClose={() => {}}
      />,
    );
    expect(screen.getByText('Select an item to see details.')).toBeInTheDocument();
  });
});
