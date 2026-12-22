import { useState } from 'react'
import Icon from '../components/Icon'
import { buttonOutline } from '../components/controlStyles'
import { useParams } from 'react-router'
import { useMutation, useQuery } from '@tanstack/react-query'
import { retrieveComputer, type ComputerDetailInterface } from '../services/retrieve-computer'
import {Sidebar} from '../components/sidebar'
import CommandSender from '../components/command-sender'
import { CommandHistory } from '../components/command-history'
import { MachineIcon } from '../components/machine-icon'
import { deleteComputer } from '../services/delete-computer'
import { type ComputerListItemInterface } from '../services/list-computers'
import { queryClient } from '../queryclient'

interface ComputerInfoInterface {
  "Last seen": string,
  "Created at": string;
  "Installation user": string;
  "Home user": string;
  "OS":string;
  owner:string,
  "Installation Path": string
}

const displayInfo = (
  computer: ComputerDetailInterface
): ComputerInfoInterface => {
  return {
    "Last seen": computer.lastSeen,
    "Created at": computer.createdAt,
    "Installation user": computer.installationUser,
    "Home user": computer.homeUser,
    "OS": `${computer.osRelease} ${computer.osVersion} ${computer.architecture}`,
    owner: computer.owner,
    "Installation Path": computer.installationPath
  }
};


export const ComputerDetailPage = () => {
  const {id=''} = useParams<{id: string}>();

  const {data: computer={} as ComputerDetailInterface} = useQuery<ComputerDetailInterface>({
    queryKey: ['computer', id],
    queryFn: () => retrieveComputer(id)
  });
  
  
  const {mutate} = useMutation({
    mutationFn: async () => {
      deleteComputer({id: computer.id});  
    },
    onSuccess: () => {
      queryClient.setQueryData<ComputerListItemInterface[]>(['computers'], old => 
        old?.map(item => {if (item.id ===computer.id ) computer.isDeleted=true;  return item})
      )
    }
  })
  
  const [isDisplayDetail, setIsDisplayDetail] = useState<boolean>(false);
  const toggleDisplayDetail = () => {
    setIsDisplayDetail(prev => !prev);
  }

  return <main className="
    grid flex-1 min-h-0 min-w-0
    overflow-hidden
    md:grid-cols-[300px_minmax(0,1fr)]
    lg:grid-cols-[400px_minmax(0,1fr)]
    md:grid-rows-[minmax(0,1fr)]
  ">
    <Sidebar activeComputerId={computer.id} />

    <section className="flex  flex-col bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-7">
        <div className="min-w-0 flex-1">
          <div className='flex gap-3 items-center'>
            <MachineIcon size={15} />
            <div className='flex flex-col gap-2'>
              <h1 tabIndex={-1} className="font-display text-xl leading-tight font-extrabold">
                {computer.hostname}
              </h1>
              <p className="text-sm text-muted">
                {computer.os}
              </p>
            </div>
          </div>
        </div>
        <button type="button" className={buttonOutline} onClick={toggleDisplayDetail}>
          <Icon name={isDisplayDetail ? 'close' : 'info'} size={18} />
          <span className="hidden sm:inline">
            Computer Detail
          </span>
        </button>
        {computer.isDeleted?
          <span className="rounded-full bg-red-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-red-500">
            Deleted
          </span>
        :
          <button type="button" className={buttonOutline} onClick={() => mutate()}>
            <Icon name="trash" size={18} color="red"/>
          </button>
        }
      </div>
      {isDisplayDetail && 
        <div id="employee-details" className="border-b border-line bg-paper px-4 py-4 sm:px-7">
          <dl className="grid gap-3 text-sm sm:grid-cols-2 xl:grid-cols-4">
            {Object.entries(displayInfo(computer))
              .map(([key, value], index) => 
                <div key={index} className="min-w-0">
                  <dt className="font-bold">
                    {key}
                  </dt>
                  <dd className="mt-1 wrap-break-word text-muted">
                    {value}
                  </dd>
                </div>
              )
            }
          </dl>
        </div>
      }
      <CommandHistory computer={computer}/>
      {!computer.isDeleted && <CommandSender computerId={id} /> }
    </section>
  </main>
}
