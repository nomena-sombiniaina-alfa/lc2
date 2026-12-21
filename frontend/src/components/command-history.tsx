import { useLayoutEffect, useRef } from 'react'
import Icon from './Icon'
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { listCommands, type CommandListItem } from '../services/list-commands';
import { CommandItem } from './command-item';
import type { ComputerListItemInterface } from '../services/list-computers';
import { scrollbar } from './controlStyles';
import type { ComputerDetailInterface } from '../services/retrieve-computer';

interface CommandHistoryInterface {
  computer: ComputerDetailInterface
}
export const CommandHistory = ({computer}: CommandHistoryInterface) => {
  const queryclient = useQueryClient();
  const {data: commands = []} = useQuery<CommandListItem[]>({
    queryKey: ["commands", computer.id],
    queryFn: async () => {
      const computers = await listCommands(computer.id);
      queryclient.setQueriesData<ComputerListItemInterface[]>({queryKey: ['computers']}, old => old?.map(computer => {if(computer.id === computer.id) computer.newResponses=0; return computer}))
      return computers
    },
  });

  const containerRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const maxScroll = element.scrollHeight - element.clientHeight;

    element.scrollTo({
      top: Math.max(0, maxScroll - 120),
      behavior: 'instant',
    });

    requestAnimationFrame(() => {
      element.scrollTo({
        top: element.scrollHeight,
        behavior: 'smooth',
      });
    });
  }, [computer.id, commands.length]);

  return <div 
    className="flex flex-1 min-h-0 overflow-y-auto sm:px-7 w-full">
    <div ref={containerRef} className={`mx-auto w-full flex flex-1 flex-col py-6 px-8 min-h-0 overflow-auto ${scrollbar}`}>
      {!commands.length && !computer.isDeleted && 
        <div className="mx-auto mt-8 max-w-sm text-center sm:mt-14">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-tint text-accent">
            <Icon name="message" size={26} />
          </span>
          <h2 className="mt-4 font-display text-2xl font-extrabold">
            Send first command
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted">
            $ whoami ...
          </p>
        </div>
      }
      {commands.map(command => <CommandItem key={command.id} command={command} />)}
      {computer.isDeleted && (
        <div className="mx-auto my-auto w-full max-w-md px-6 py-12">
          <div className="flex flex-col items-center text-center">
            <div className="grid size-16 place-items-center rounded-2xl bg-tint text-muted">
              <Icon name="monitor-x" size={30} />
            </div>

            <h2 className="mt-5 font-display text-2xl font-extrabold">
              Computer deleted
            </h2>

            <p className="mt-2 text-sm leading-6 text-muted">
              This computer is no longer available.
              Its connection and command execution have been permanently disabled.
            </p>

            <div className="mt-6 flex items-center gap-2 rounded-xl bg-tint/60 px-4 py-3 text-xs text-muted">
              <Icon name="info" size={15} />
              Previously recorded commands are still be available.
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
}
