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
    return <li key={computer.id}>
        <button 
            type="button" 
            onClick={() => openComputer(computer.id)} 
            className={`flex min-h-12 w-full items-center gap-2.5 rounded-xl px-2 text-left text-sm hover:bg-highlight ${isActive ? 'bg-forest font-bold text-accent' : computer.newResponses>0?'bg-highlight font-bold text-warning':''}`}
        >
            <span>
                {computer.hostname}
            </span>
            {computer.newResponses>0 && <span className="h-4 w-4 pt-0.5 text-center flex justify-center items-center rounded-full bg-danger text-accent text-xs">{formatNewResponsesCount(computer)}</span> }
            
            <span className={`ml-auto text-sm text-accent`}>{computer.owner}</span>
            <span className={`size-2 shrink-0 rounded-full ${statusDesign[computer.status].bg}`} />
        </button>
    </li>
}