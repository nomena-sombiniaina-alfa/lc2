import { formatDate } from "../../../shared/services/format-date";
import { http } from "../../../shared/services/http";



export interface CommandListItem {
    script: string;
    response: string|null;
    id: string;
    createdAt: string;
    completedAt: string|null;
}

interface CommandListItemDTO extends Omit<CommandListItem, 'createdAt'|'completedAt'>{
    created_at: string;
    completed_at: string|null;
}

const transformDTO = (dto: CommandListItemDTO): CommandListItem => ({
    ...dto, 
    createdAt: formatDate(dto.created_at),
    completedAt: formatDate(dto.completed_at),
})
export const listCommands = async (id: string): Promise<CommandListItem[]> => {
    if (!id) throw new TypeError("No id for list commands");
    const commands = await http.post<CommandListItemDTO[]>(`/commands/consume`, {'computer_id': id});
    return commands.data.map(transformDTO)
}