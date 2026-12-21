import { formatDate } from "./format-date";
import { http } from "./http"


export interface CommandListItem {
    script: string;
    response: string;
    id: string;
    createdAt: string;
    completedAt: string;
}

interface CommandListItemDTO extends Omit<CommandListItem, 'createdAt'|'completedAt'>{
    created_at: string;
    completed_at: string
}

const transformDTO = (dto: CommandListItemDTO): CommandListItem => ({
    ...dto, 
    createdAt: formatDate(dto.created_at),
    completedAt: formatDate(dto.completed_at),
})
export const listCommands = async (id: string): Promise<CommandListItem[]> => {
    const commands = await http.get<CommandListItemDTO[]>(`/commands/`, {'computer_id': id});
    console.log('commands : ', commands)
    return commands.map(transformDTO)
}