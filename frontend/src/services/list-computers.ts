import { formatDate } from "./format-date";
import { http } from "./http"

export interface ComputerListItemInterface {
    id: string;
    hostname: string;
    status: 'dead'|'online'|'stale';
    os: string;
    lastSeen: string;
    owner: string;
    newResponses: number;
}
interface ComputerListItemInterfaceDTO extends Omit<ComputerListItemInterface, 'lastSeen'|'newResponses'> {
    last_seen: string;
    new_responses: number;
}
const transformDTO = (dto: ComputerListItemInterfaceDTO): ComputerListItemInterface => {
    return {...dto, lastSeen: formatDate(dto.last_seen), newResponses: dto.new_responses}
}
export const listComputers = async (): Promise<ComputerListItemInterface[]>=> {
    const computers = await http.get<ComputerListItemInterfaceDTO[]>('/computers')
    return computers.map(transformDTO)
}

