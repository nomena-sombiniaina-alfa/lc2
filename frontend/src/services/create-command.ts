import { http } from "./http";

interface CreateCommandInterface  {
    script: string;
    computer_id: string;
}
export const createCommand = async (command:CreateCommandInterface) => {
    const response = await http.post('commands/', command)
    console.log(response)
}