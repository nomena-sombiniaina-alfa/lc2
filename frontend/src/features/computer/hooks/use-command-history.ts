import { useQuery } from '@tanstack/react-query'
import { querykeys } from '../../../shared/constants/querykeys'
import { listCommands } from '../services/list-commands'


export function useCommandHistory(computerId: string) {
  return useQuery({
    queryKey: querykeys.commands(computerId),
    queryFn: () => listCommands(computerId),
    enabled: Boolean(computerId),
    retry: 1,
  })
}