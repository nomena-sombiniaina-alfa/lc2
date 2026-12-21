import { http } from "./http";

interface CreateCommandInterface  {
    script: string;
    computer_id: string;
}
export const createCommand = async (command:CreateCommandInterface) => {
    return http.post('commands/', command)
}