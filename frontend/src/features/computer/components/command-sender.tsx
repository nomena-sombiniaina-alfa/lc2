import { useLayoutEffect, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent, ChangeEvent } from 'react'
import { AlertCircle, LoaderCircle, Send, Terminal } from 'lucide-react'

import { useCreateCommand } from '../hooks/use-create-command'
import { getApiErrorMessage } from '../../../shared/constants/api-errors'

interface CommandSenderProps {
  computerId: string
}

const MAX_HEIGHT = 240

export default function CommandSender({ computerId }: CommandSenderProps) {
  const [script, setScript] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const createCommand = useCreateCommand(computerId)
  const isPending = createCommand.isPending
  const canSubmit = Boolean(script.trim()) && !isPending

  // Resize the textarea to fit its content, up to MAX_HEIGHT.
  useLayoutEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    textarea.style.height = 'auto'

    const height = Math.min(textarea.scrollHeight, MAX_HEIGHT)

    textarea.style.height = `${height}px`
    textarea.style.overflowY =
      textarea.scrollHeight > MAX_HEIGHT ? 'auto' : 'hidden'
  }, [script])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!script.trim() || isPending) return

    createCommand.mutate(script, {
      onSuccess: () => {
        setScript('')
        textareaRef.current?.focus()
      },
    })
  }

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    setScript(event.target.value)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key !== 'Enter' ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    ) {
      return
    }

    event.preventDefault()
    event.currentTarget.form?.requestSubmit()
  }

  return (
    <div className="w-full">
      {createCommand.isError && (
        <div
          role="alert"
          className="mb-3 flex items-start gap-2 rounded-lg border border-danger/20 bg-danger/5 px-3 py-2.5 text-sm text-danger"
        >
          <AlertCircle size={16} className="mt-0.5 shrink-0" />
          <span>{getApiErrorMessage(createCommand.error)}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 rounded-2xl border border-input bg-surface p-2 shadow-sm transition focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/15"
      >
        <div className="grid size-10 shrink-0 place-items-center text-muted-foreground">
          <Terminal size={19} />
        </div>

        <label htmlFor="command-script" className="sr-only">
          Command to execute
        </label>

        <textarea
          id="command-script"
          ref={textareaRef}
          rows={1}
          value={script}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={isPending}
          placeholder="Send a command..."
          spellCheck={false}
          autoComplete="off"
          className="max-h-[240px] min-h-10 min-w-0 flex-1 resize-none overflow-y-hidden bg-transparent px-2 py-2.5 text-sm leading-6 text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={!canSubmit}
          aria-label={isPending ? 'Sending command' : 'Send command'}
          title="Send command"
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isPending ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Send size={18} />
          )}
        </button>
      </form>

      <p className="mt-2 px-2 text-center text-[11px] text-muted-foreground">
        Enter to send · Shift + Enter for a new line
      </p>
    </div>
  )
}
