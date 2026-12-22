import { useMutation, useQueryClient } from '@tanstack/react-query'
import { querykeys } from '../../../shared/constants/querykeys'
import { createCommand } from '../services/create-command'


export function useCreateCommand(computerId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (script: string) =>
      createCommand({
        computer_id: computerId,
        script,
      }),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: querykeys.commands(computerId),
      })

      await queryClient.invalidateQueries({
        queryKey: querykeys.computers,
      })
    },
  })
}