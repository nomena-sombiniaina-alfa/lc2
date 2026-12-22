import { http } from "../../../shared/services/http";

interface CreateCommandInterface  {
    script: string;
    computer_id: string;
}
export const createCommand = async (command:CreateCommandInterface) => {
    return http.post('commands', command)
}