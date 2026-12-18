import { useLayoutEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { buttonSolid } from './controlStyles'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createCommand } from '../services/create-command'

interface CommandSenderProps{
  computerId: string
}

const MAX_HEIGHT = 240;

export default function CommandSender({computerId}: CommandSenderProps) {
  const [script, setScript] = useState('');
  const queryclient = useQueryClient();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_HEIGHT)}px`;
    textarea.style.overflowY =
      textarea.scrollHeight > MAX_HEIGHT ? 'auto' : 'hidden';

  }, [script]);

  const { mutate, isPending } = useMutation({
    mutationFn: () => {
      setScript('');
      return createCommand({
        computer_id: computerId,
        script,
      })
    },
    onSuccess: ()=> {
      queryclient.invalidateQueries({
        queryKey: ['commands', computerId]
      })
    }
  });

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!script.trim() || isPending) return;

    mutate();
  };

  const onChangeScript = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setScript(event.target.value);
  };

  const onKeyDownScript = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key === 'Enter' &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };
  return <div className="sticky mt-auto bottom-0 px-4 pt-2 pb-4 sm:px-7">
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-3xl gap-2 rounded-2xl border border-field bg-paper p-2"
    >
      <label htmlFor="composer" className='size-11 flex justify-center items-center'>
        <Icon name="terminal" size={20} />

      </label>
      <textarea
        id="composer"
        ref={textareaRef}
        rows={1}
        value={script}
        onChange={onChangeScript}
        onKeyDown={onKeyDownScript}
        placeholder="Send command ..."
        className="min-h-12 max-h-60 min-w-0 flex-1 resize-none overflow-y-hidden rounded-xl px-4 py-3 text-sm leading-6 placeholder:text-muted focus:outline-none"
      />

      <button
        type="submit"
        onSubmit={() => mutate()}
        disabled={!script.trim()}
        className={`${buttonSolid} size-11 shrink-0 px-0`}
      >
        <Icon name="send" size={20} />
      </button>
    </form>
  </div>
}
