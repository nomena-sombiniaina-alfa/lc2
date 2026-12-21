import { http } from "./http"
import type { ComputerListItemInterface } from "./list-computers"

export const deleteComputer = async({id}:{id: string}) => {
    return http.delete(`/computers/${id}/`)
}

export const filterDeletedComputer = (computers: ComputerListItemInterface[]): ComputerListItemInterface[] => computers.filter(computer => !computer.isDeleted) 