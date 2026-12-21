import Icon from './Icon'
import { type ComputerListItemInterface } from '../services/list-computers'
import {MachineIcon} from './machine-icon'
import { useNavigate } from 'react-router'
import { statusDesign } from '../services/computer-status'
interface ComputerCardProps {
  computer: ComputerListItemInterface
}

export const ComputerCard = ({computer}: ComputerCardProps) => {
  const navigate = useNavigate();
  const consultComputer = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    navigate(`/computer/${computer.id}`)
  }
  console.log(computer.isDeleted)

  return <button className="relative min-w-0 rounded-[20px] border border-line bg-surface px-4 pt-5 hover:border-field sm:px-5" onClick={consultComputer}>
    <div className='flex justify-between'>
      <div className="flex min-w-0 items-center gap-3.5">
        <MachineIcon />
        <div className="min-w-0">
          <h3 className="font-display text-lg leading-tight font-extrabold tracking-[-.025em]">{computer.hostname}</h3>
          <p className="mt-1 text-sm text-muted">{computer.os}</p>
        </div>
      </div>
      <div>
        {computer.isDeleted && (
          <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-red-500">
            Deleted
          </span>
        )}
      <p className='text-sm text-accent'>{computer.owner}</p>
      </div>
    </div>
    <div className="my-3.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
      <span className="rounded-full px-2.5 py-1 text-xs font-bold">Last activity : {computer.lastSeen}</span>
      <span className={`inline-flex items-center gap-2 text-xs font-bold ${statusDesign[computer.status].text}`}>
        <span className={`size-2 rounded-full ${statusDesign[computer.status].bg}`} />
        {computer.status}
      </span>
    </div>
    <p className="flex min-h-12 w-full items-center gap-2 border-t border-line text-left text-sm font-bold text-accent after:absolute after:inset-0 after:rounded-[20px] hover:underline">
      Open computer<span className="ml-auto"><Icon name="right" size={17} /></span>
    </p>
  </button>
}
