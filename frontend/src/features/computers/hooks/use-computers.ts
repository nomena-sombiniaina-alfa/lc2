import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { querykeys } from '../../../shared/constants/querykeys'
import { listComputers, type ComputerListItemInterface } from '../services/list-computers'


export type StatusFilter = 'all' | 'online' | 'stale' | 'dead'

export const useComputers = () => {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

    const query = useQuery<ComputerListItemInterface[]>({
        queryKey: querykeys.computers,
        queryFn: listComputers,
        refetchOnMount: 'always',
    })

    const stats = useMemo(() => {
        const computers = query.data ?? []
        const active = computers.filter(computer => !computer.isDeleted)

        return {
            registered: computers.length,
            online: active.filter(c => c.status === 'online').length,
            stale: active.filter(c => c.status === 'stale').length,
            dead: active.filter(c => c.status === 'dead').length,
            responses: active.reduce(
                (total, computer) => total + (computer.newResponses ?? 0),
                0
            ),
        }
    }, [query.data])

    const filteredComputers = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase()

        return (query.data ?? []).filter(computer => {
            const matchesSearch = [
                computer.hostname,
                computer.os,
                computer.owner,
            ].some(value =>
                value?.toLowerCase().includes(normalizedSearch)
            )

            const matchesStatus =
                statusFilter === 'all' ||
                computer.status === statusFilter

            return matchesSearch && matchesStatus
        })
    }, [query.data, search, statusFilter])

    const clearFilters = () => {
        setSearch('')
        setStatusFilter('all')
    }

    const filterCounts = useMemo(() => {
        const all = query.data ?? []

        return {
            all: all.length,
            online: all.filter(c => c.status === 'online').length,
            stale: all.filter(c => c.status === 'stale').length,
            dead: all.filter(c => c.status === 'dead').length,
        }
    }, [query.data])

    return {
        ...query,
        stats,
        filteredComputers,
        search,
        setSearch,
        statusFilter,
        setStatusFilter,
        clearFilters,
        filterCounts
    }
}