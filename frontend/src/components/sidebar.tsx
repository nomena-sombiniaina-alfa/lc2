import { useNavigate } from 'react-router'
import Icon from './Icon'
import { buttonOutline, scrollbar } from './controlStyles'
import { type ComputerListItemInterface, listComputers } from '../services/list-computers'
import { useQuery } from '@tanstack/react-query'
import { ComputerSidebarItem } from './computer-sidebar-item'
import { filterDeletedComputer } from '../services/delete-computer'

type SideBarProps = {
  activeComputerId: string
}

export const Sidebar = ({activeComputerId}: SideBarProps) => {
  const navigate = useNavigate()
  const {data: computers=[]} = useQuery<ComputerListItemInterface[]>({
      queryKey: ['computers'],
      queryFn: listComputers,
      refetchOnMount: 'always'
    })
    
  const navigateHome = ():void => {
    navigate('/')
  }
  return   <aside className="flex flex-1 flex-col border-b border-line bg-soft p-4 md:border-r md:border-b-0 md:p-5">
    <button
      type="button"
      className={`${buttonOutline} w-full justify-start`}
      onClick={navigateHome}
    >
      <Icon name="back" size={17} />
      Back to dashboard
    </button>

    <div className="mt-6 flex flex-1 min-h-0 flex-col">
      <h2 className="px-2 font-display text-lg font-extrabold">
        Computers
      </h2>

      <ul className={`mt-3 flex flex-1 min-h-0 flex-col gap-1 overflow-y-auto ${scrollbar}`}>
        {filterDeletedComputer(computers).map(computer => (
          <ComputerSidebarItem
            key={computer.id}
            computer={computer}
            isActive={computer.id === activeComputerId}
          />
        ))}
      </ul>
    </div>
  </aside>
}
