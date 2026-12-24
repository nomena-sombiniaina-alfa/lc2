
export const formatDate = (date: string|null) => {
    if (!date) return '-'
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'})

    return dateFormatter.format(new Date(date));
};
