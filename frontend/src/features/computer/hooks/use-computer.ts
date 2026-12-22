import { useQuery } from '@tanstack/react-query'

import { retrieveComputer } from '../services/retrieve-computer'
import { querykeys } from '../../../shared/constants/querykeys'

export function useComputer(id: string) {
  return useQuery({
    queryKey: querykeys.computer(id),
    queryFn: () => retrieveComputer(id),
    enabled: Boolean(id),
    retry: 1,
  })
}