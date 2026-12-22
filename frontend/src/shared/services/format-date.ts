
export const formatDate = (date: string|null) => {
    if (!date) return '-'
    const dateFormatter = new Intl.DateTimeFormat('us-US', {
    dateStyle: 'medium',
    timeStyle: 'short'})

    return dateFormatter.format(new Date(date));
};
