
import { useParams } from 'react-router'

import { useComputer } from '../hooks/use-computer'
import { useDeleteComputer } from '../hooks/use-delete-computer'

import { ComputerSidebar } from '../components/computer-sidebar'
import { ComputerHeader } from '../components/computer-header'
import {
  ComputerPageState,
  InlineError,
} from '../components/computer-page-state'
import { CommandHistory } from '../components/command-history'
import CommandSender from '../components/command-sender'
import { getApiErrorMessage } from '../../../shared/constants/api-errors'

export function ComputerDetailPage() {
  const { id = '' } = useParams<{ id: string }>()

  const computerQuery = useComputer(id)
  const computer = computerQuery.data

  const deleteMutation = useDeleteComputer(id)

  if (!id) {
    return (
      <ComputerPageState
        title="Invalid computer"
        message="No computer identifier was provided."
      />
    )
  }

  if (computerQuery.isPending && !computer) {
    return <ComputerPageState title="Loading computer" loading />
  }

  if (computerQuery.isError && !computer) {
    return (
      <ComputerPageState
        title="Unable to load computer"
        message={getApiErrorMessage(computerQuery.error)}
        action={
          <button
            type="button"
            onClick={() => void computerQuery.refetch()}
            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Try again
          </button>
        }
      />
    )
  }

  if (!computer) return null

  const handleDelete = () => {
    const confirmed = window.confirm(
      `Delete ${computer.hostname}? Its command history will remain available.`,
    )

    if (confirmed) {
      deleteMutation.mutate()
    }
  }

  return (
    <div className="
      flex h-full min-h-0 min-w-0 w-full
      overflow-hidden bg-background
    ">
      <ComputerSidebar activeComputerId={computer.id} />

      <section className="
        flex flex-1 min-h-0 min-w-0 flex-col
        overflow-hidden bg-background
      ">
        {/* Fixed header */}
        <div className="shrink-0">
          <ComputerHeader
            computer={computer}
            isDeleting={deleteMutation.isPending}
            onDelete={handleDelete}
          />
        </div>

        {/* Notifications */}
        {computerQuery.isError && (
          <div className="shrink-0">
            <InlineError
              message="Unable to refresh computer information. Displaying the last available data."
            />
          </div>
        )}

        {deleteMutation.isError && (
          <div className="shrink-0">
            <InlineError
              message={getApiErrorMessage(deleteMutation.error)}
            />
          </div>
        )}

        {/* Scrollable history */}
        <div className="flex-1 min-h-0 min-w-0 overflow-hidden">
          <CommandHistory computer={computer} />
        </div>

        {/* Fixed composer */}
        {!computer.isDeleted && (
          <div className="
            z-10 shrink-0 border-t border-border
            bg-surface px-4 py-3 sm:px-6
          ">
            <div className="mx-auto w-full max-w-4xl">
              <CommandSender computerId={computer.id} />
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
