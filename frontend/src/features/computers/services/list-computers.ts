import { formatDate } from "../../../shared/services/format-date";
import { http } from "../../../shared/services/http";

export interface ComputerListItemInterface {
    id: string;
    hostname: string;
    status: 'dead'|'online'|'stale';
    os: string;
    lastSeen: string;
    owner: string;
    newResponses: number;
    isDeleted: boolean;
}
interface ComputerListItemInterfaceDTO extends Omit<ComputerListItemInterface, 'lastSeen'|'newResponses'|'is_deleted'> {
    last_seen: string;
    new_responses: number;
    is_deleted: boolean
}
const transformDTO = (dto: ComputerListItemInterfaceDTO): ComputerListItemInterface => {
    return {...dto, lastSeen: formatDate(dto.last_seen), newResponses: dto.new_responses, isDeleted: dto.is_deleted}
}
export const listComputers = async (): Promise<ComputerListItemInterface[]>=> {
    const computers = await http.get<ComputerListItemInterfaceDTO[]>('/computers')
    return computers.data.map(transformDTO)
}

