import { useQuery } from '@tanstack/react-query'
import { listComputers, type ComputerListItemInterface } from '../services/list-computers'
import { ComputerCard } from '../components/computer-card'
import { EmptyComputers } from '../components/empty-computers'
import { scrollbar } from '../components/controlStyles'

export const  ComputerListPage = () => {
  const {data: computers=[]} = useQuery<ComputerListItemInterface[]>({
    queryKey: ['computers'],
    queryFn: listComputers,
    refetchOnMount: 'always'
  })
  if (!computers.length) return <EmptyComputers />

  return <main className="mx-auto flex flex-1 min-h-0 min-w-0 w-full flex-col overflow-hidden px-4 pb-6 sm:px-8 lg:px-10">
  <section className="flex flex-1 min-h-0 flex-col">
    <div className="flex shrink-0 flex-wrap items-end justify-between gap-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h2
          id="directory-heading"
          className="font-display text-[26px] font-extrabold tracking-[-.045em]"
        >
          Computers
        </h2>
      </div>
    </div>

    <div className={`mt-5 grid flex-1 min-h-0 grid-cols-1 content-start gap-4 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${scrollbar}`}>
      {computers?.map(computer => (
        <ComputerCard key={computer.id} computer={computer} />
      ))}
      
    </div>
  </section>
</main>
}
