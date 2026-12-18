import type { ComputerListItemInterface } from "./list-computers";

export const formatNewResponsesCount = (computer: ComputerListItemInterface):string => {
    if (computer.newResponses<=0) return '';
    else if (computer.newResponses>9) return "+9";
    return `${computer.newResponses}`
}