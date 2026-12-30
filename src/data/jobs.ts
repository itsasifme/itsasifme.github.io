// Company logos for the Experience section, newest job first.
export const jobs = [
    {
        id: 'adventure',
        company: 'Adventure Dhaka Ltd',
        current: true,
        url: 'https://adventurekk.com/adventure-bangladesh/',
        logo: { src: '/images/logos/adventure.svg', alt: 'Adventure Dhaka Ltd', img: 'h-4', box: 'bg-white' },
    },
    {
        id: 'unlocklive',
        company: 'UnlockLive IT Ltd',
        current: false,
        url: 'https://www.unlocklive.com/',
        logo: {
            src: '/images/logos/unlocklive-full.png',
            alt: 'UnlockLive IT Ltd.',
            img: 'h-6',
            box: 'bg-slate-900 border border-transparent dark:border-slate-600',
        },
    },
    {
        id: 'stsolutions',
        company: 'ST Solutions International LLC',
        current: false,
        url: null, // the company is closed, so no link
        logo: { src: '/images/logos/st-solutions.png', alt: 'ST Solutions', img: 'h-5', box: 'bg-white' },
    },
] as const;
