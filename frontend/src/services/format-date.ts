
export const formatDate = (date: string) => {

    const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short'})

    return dateFormatter.format(new Date(date));
};
