// Logos, links and icons for the Background section.
export const certs = [
    { id: 'bsc', logo: '/images/logos/daffodil.png', alt: 'Daffodil International University' },
    {
        id: 'aws',
        logo: '/images/logos/aws-saa.png',
        alt: 'AWS Certified Solutions Architect – Associate badge',
        verify: {
            site: 'Credly',
            href: 'https://www.credly.com/badges/71e32194-32b0-46d5-b529-55a19a27ded7/public_url',
        },
    },
    {
        id: 'csm',
        logo: '/images/logos/scrum-alliance.svg',
        alt: 'Scrum Alliance',
        verify: { site: 'BadgeCert', href: 'https://app.badgecert.com/public/badges/biacjbdk' },
    },
    {
        id: 'sql',
        logo: '/images/logos/hackerrank.svg',
        alt: 'HackerRank',
        verify: { site: 'HackerRank', href: 'https://www.hackerrank.com/certificates/058979d5bc61' },
    },
] as const;

export const awards = [
    { id: 'silver', icon: 'fas fa-medal', circle: 'bg-slate-100/50 dark:bg-slate-700/30 text-slate-400' },
    { id: 'integrity', icon: 'fas fa-star', circle: 'bg-yellow-50/50 dark:bg-yellow-900/30 text-yellow-500' },
    { id: 'employee', icon: 'fas fa-user-tie', circle: 'bg-blue-50/50 dark:bg-blue-900/30 text-blue-500' },
    { id: 'teamwork', icon: 'fas fa-users', circle: 'bg-green-50/50 dark:bg-green-900/30 text-green-500' },
] as const;

export const awardsOrg = 'Adventure Dhaka Ltd';

export const spokenLanguages = [
    { id: 'english', icon: 'fas fa-comments text-indigo-500 dark:text-indigo-400' },
    { id: 'bengali', icon: 'fas fa-house text-emerald-600 dark:text-emerald-400' },
    { id: 'german', icon: 'fas fa-seedling text-amber-500' },
] as const;
