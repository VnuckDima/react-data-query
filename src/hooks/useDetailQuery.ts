import { useQuery } from '@tanstack/react-query';
import { getRepository, getUser } from '../api/github';
import { githubKeys } from '../api/queryKeys';
import type { Detail, SearchMode } from '../types';
import { DETAIL_QUERY_TEXT } from './constants';

export function useDetailQuery(mode: SearchMode, id: string | null) {
  return useQuery<Detail>({
    queryKey: githubKeys.detail(mode, id ?? ''),
    queryFn: ({ signal }) => {
      if (!id) {
        throw new Error(DETAIL_QUERY_TEXT.missingId);
      }
      if (mode === 'repositories') {
        const [owner = '', repo = ''] = id.split('/');
        return getRepository(owner, repo, signal);
      }
      return getUser(id, signal);
    },
    enabled: Boolean(id),
  });
}
