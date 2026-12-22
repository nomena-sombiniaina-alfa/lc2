import { Outlet } from 'react-router'
import { Header } from './header'

export const AppLayout = () => {
  return (
    <div className="
      flex h-dvh w-full flex-col
      overflow-hidden bg-background text-foreground
    ">
      <div className="shrink-0">
        <Header />
      </div>

      <main className="
        min-h-0 min-w-0 flex-1
        overflow-x-hidden overflow-y-auto
        overscroll-y-contain
      ">
        <Outlet />
      </main>
    </div>
  )
}
