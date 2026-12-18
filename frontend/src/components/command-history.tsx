import { useLayoutEffect, useRef } from 'react'
import Icon from './Icon'
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { listCommands, type CommandListItem } from '../services/list-commands';
import { CommandItem } from './command-item';
import type { ComputerListItemInterface } from '../services/list-computers';

interface CommandHistoryInterface {
  computerId: string;
}
export const CommandHistory = ({computerId}: CommandHistoryInterface) => {
  const queryclient = useQueryClient();
  const {data: commands = []} = useQuery<CommandListItem[]>({
    queryKey: ["commands", computerId],
    queryFn: async () => {
      const computers = await listCommands(computerId);
      queryclient.setQueriesData<ComputerListItemInterface[]>({queryKey: ['computers']}, old => old?.map(computer => {if(computer.id === computerId) computer.newResponses=0; return computer}))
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
  }, [computerId, commands.length]);

  return <div 
    ref={containerRef}
    className="flex min-h-[300px] flex-1 overflow-y-auto px-4 py-6 sm:px-7 md:max-h-[max(390px,calc(100dvh-248px))]">
    <div className="mx-auto w-full max-w-3xl">
      {!commands.length && 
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
    </div>
  </div>
}
