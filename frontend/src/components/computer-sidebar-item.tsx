import { useNavigate } from "react-router"
import { type ComputerListItemInterface } from '../services/list-computers'
import { statusDesign } from "../services/computer-status";
import { formatNewResponsesCount } from "../services/format-new-responses-count";

interface ComputerSideBaerItemProps {
    computer: ComputerListItemInterface,
    isActive: boolean
}
export const ComputerSidebarItem = ({computer, isActive}: ComputerSideBaerItemProps) => {
    const navigate = useNavigate();
    const openComputer = (id: string):void => {
        navigate(`/computer/${id}`);
    }
    return (
        <li key={computer.id}>
            <button
                type="button"
                onClick={() => openComputer(computer.id)}
                className={`
                    flex min-h-12 w-full items-center gap-2.5
                    rounded-xl px-2 text-left text-sm
                    hover:bg-highlight
                    ${
                        isActive
                            ? 'bg-forest font-bold text-white hover:text-surface'
                            : computer.newResponses > 0
                                ? 'bg-highlight font-bold text-warning'
                                : 'text-ink'
                    }
                `}
            >
                <span className="min-w-0 truncate">
                    {computer.hostname}
                </span>

                {computer.newResponses > 0 && (
                    <span className="
                        flex size-4 shrink-0 items-center justify-center
                        rounded-full bg-danger text-white text-xs
                    ">
                        {formatNewResponsesCount(computer)}
                    </span>
                )}

                <span className={`
                    ml-auto truncate text-sm
                    ${isActive ? 'text-ink' : 'text-muted'}
                `}>
                    {computer.owner}
                </span>

                <span
                    className={`
                        size-2 shrink-0 rounded-full
                        ${statusDesign[computer.status].bg}
                    `}
                />
            </button>
        </li>
    );
}