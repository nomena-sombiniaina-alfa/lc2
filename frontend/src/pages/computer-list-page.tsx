import { useQuery } from '@tanstack/react-query'
import { listComputers, type ComputerListItemInterface } from '../services/list-computers'
import { ComputerCard } from '../components/computer-card'
import { EmptyComputers } from '../components/empty-computers'

export const  ComputerListPage = () => {
  const {data: computers=[]} = useQuery<ComputerListItemInterface[]>({
    queryKey: ['computers'],
    queryFn: listComputers,
    refetchOnMount: 'always'
  })
  if (!computers.length) return <EmptyComputers />

  return <main className="mx-auto px-4 pb-6 sm:px-8 lg:px-10">
      <section className="flex-1 flex flex-col">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 id="directory-heading" className="font-display text-[26px] font-extrabold tracking-[-.045em]">Computers</h2>
          </div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 flex flex-col flex-1">
          {computers?.map(computer => <ComputerCard key={computer.id} computer={computer} />)}
        </div>
      </section>
   </main>
}
