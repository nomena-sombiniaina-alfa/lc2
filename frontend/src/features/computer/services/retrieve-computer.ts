import { formatDate } from "../../../shared/services/format-date";
import { http } from "../../../shared/services/http";

interface ComputerDetailInterfaceDTO {
    id: string;
    hostname: string;
    status: "online"|"dead"|"stale";
    last_seen: string;
    created_at: string;
    owner: string;
    installation_user: string;
    home_user: string;
    os: string;
    os_release: string;
    os_version: string;
    architecture: string;
    is_deleted: boolean;
    installation_path: string;
}
export interface ComputerDetailInterface extends Omit<ComputerDetailInterfaceDTO, 'last_seen'|'created_at'|'installation_user'|'home_user'|'os_release'|'os_version'|'is_deleted'>{
    lastSeen: string;
    createdAt: string;
    installationUser: string;
    homeUser: string;
    osRelease: string;
    osVersion: string;
    isDeleted: boolean;
    installationPath: string;
}

const transformDTO = (dto: ComputerDetailInterfaceDTO):ComputerDetailInterface => {
    return {...dto, 
        homeUser: dto.home_user,
        installationUser: dto.installation_user,
        osRelease: dto.os_release,
        osVersion: dto.os_version,
        lastSeen: formatDate(dto.last_seen),
        createdAt: formatDate(dto.created_at),
        isDeleted: dto.is_deleted,
        installationPath: dto.installation_path
    }
}
export const retrieveComputer = async (id: string): Promise<ComputerDetailInterface> => {
    const computer = await http.get<ComputerDetailInterfaceDTO>(`/computers/${id}`)
    return transformDTO(computer.data)
}