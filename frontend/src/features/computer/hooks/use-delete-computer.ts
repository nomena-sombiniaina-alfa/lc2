import { useMutation, useQueryClient } from '@tanstack/react-query'

import { deleteComputer } from '../services/delete-computer'
import { querykeys } from '../../../shared/constants/querykeys'

export function useDeleteComputer(computerId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => deleteComputer({ id: computerId }),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: querykeys.computers,
        }),
        queryClient.invalidateQueries({
          queryKey: querykeys.computer(computerId),
        }),
      ])
    },
  })
}