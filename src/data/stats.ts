// Icons and colors for the "At a Glance" and "Recent Impact" cards.
export const glance = [
    {
        id: 'years',
        icon: 'fas fa-calendar-check text-xl text-blue-600 dark:text-blue-400',
        circle: 'bg-blue-100 dark:bg-blue-900/40',
    },
    {
        id: 'users',
        icon: 'fas fa-users text-xl text-green-600 dark:text-green-400',
        circle: 'bg-green-100 dark:bg-green-900/40',
    },
    {
        id: 'team',
        icon: 'fas fa-people-group text-xl text-purple-600 dark:text-purple-400',
        circle: 'bg-purple-100 dark:bg-purple-900/40',
    },
    {
        id: 'downloads',
        icon: 'fas fa-download text-xl text-orange-600 dark:text-orange-400',
        circle: 'bg-orange-100 dark:bg-orange-900/40',
    },
] as const;

export const impact = [
    { id: 'speed', icon: 'fas fa-bolt text-amber-500 text-xl', circle: 'bg-amber-100 dark:bg-amber-900/40' },
    {
        id: 'uptime',
        icon: 'fas fa-heart-pulse text-green-600 dark:text-green-400 text-xl',
        circle: 'bg-green-100 dark:bg-green-900/40',
    },
    {
        id: 'cost',
        icon: 'fas fa-piggy-bank text-emerald-600 dark:text-emerald-400 text-xl',
        circle: 'bg-emerald-100 dark:bg-emerald-900/40',
    },
] as const;
