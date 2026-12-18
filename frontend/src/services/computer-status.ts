import type { ComputerListItemInterface } from "./list-computers"

export const statusDesign: Record<ComputerListItemInterface['status'], {text: string, bg: string}> = {
    stale: {
      text: 'text-warning',
      bg: 'bg-warning'
    }, 
    dead: {
      text: 'text-danger',
      bg: 'bg-danger'
    },
    online: {
      text: 'text-accent',
      bg: 'bg-accent'
    },
  }