import { type CommandListItem } from "../services/list-commands"
interface CommandItemInterface {
    command: CommandListItem
}
export const CommandItem = ({command}: CommandItemInterface) => {
    return <div className="mb-5 flex flex-col gap-2.5">
        <div className="flex flex-col items-start">
            <span className="mb-1 ml-1 text-xs text-muted">
                Created at {command.createdAt}
            </span>

            <div className="w-[86%] rounded-2xl rounded-bl-sm bg-soft px-4 py-3 text-sm leading-6 whitespace-pre-wrap wrap-break-word">
            {command.script}
            </div>
        </div>
        {command.response && (
            <div className="flex flex-col items-end">
            <span className="mb-1 mr-1 text-xs text-muted">
                Completed at {command.completedAt}
            </span>

            <div className="w-[86%] rounded-2xl rounded-br-sm bg-forest px-4 py-3 text-sm leading-6 text-white whitespace-pre-wrap wrap-break-word">
                {command.response}
            </div>
            </div>
        )}

    </div>
}