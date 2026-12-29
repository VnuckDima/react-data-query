import { useQuery } from '@tanstack/react-query';
import { getRepository, getUser } from '../api/github';
import type { Detail, SearchMode } from '../types';

export function useDetailQuery(mode: SearchMode, id: string | null) {
  return useQuery<Detail>({
    queryKey: ['github', 'detail', mode, id],
    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error('Missing id');
      }
      if (mode === 'repositories') {
        const [owner, repo] = id.split('/');
        return getRepository(owner, repo, signal);
      }
      return getUser(id, signal);
    },
    enabled: Boolean(id),
  });
}
