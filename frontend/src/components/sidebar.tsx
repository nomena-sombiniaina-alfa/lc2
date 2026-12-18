import { useNavigate } from 'react-router'
import Icon from './Icon'
import { buttonOutline } from './controlStyles'
import { type ComputerListItemInterface, listComputers } from '../services/list-computers'
import { useQuery } from '@tanstack/react-query'
import { ComputerSidebarItem } from './computer-sidebar-item'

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
  return <aside className="min-w-0 border-b border-line bg-soft p-4 md:border-r md:border-b-0 md:p-5">
    <button type="button" className={`${buttonOutline} w-full justify-start`} onClick={navigateHome}>
      <Icon name="back" size={17} />
      Back to dashboard
    </button>
    <div className="mt-6 hidden md:block">
      <h2 className="px-2 font-display text-lg font-extrabold">Computers</h2>
      <ul className="mt-3 grid gap-1">
        {computers.map(computer => <ComputerSidebarItem computer={computer} isActive={computer.id === activeComputerId} />)}
      </ul>
    </div>
  </aside>
}
