// Card colors, tags and links for the Projects section.
// Class names are written out in full so Tailwind can find them.
export const workProjects = [
    {
        id: 'skyticket',
        delay: 0,
        live: 'https://skyticket.jp',
        bar: 'border-t-blue-500',
        badge: 'text-primary bg-blue-50/50 dark:bg-blue-900/30',
        tags: ['Laravel', 'Go', 'AWS'],
    },
    {
        id: 'payment',
        delay: 50,
        bar: 'border-t-orange-500',
        badge: 'text-orange-600 dark:text-orange-400 bg-orange-50/50 dark:bg-orange-900/30',
        tags: ['AWS', 'Terraform', 'Kubernetes', 'Argo CD'],
    },
    {
        id: 'amazon',
        delay: 100,
        bar: 'border-t-green-500',
        badge: 'text-green-600 dark:text-green-400 bg-green-50/50 dark:bg-green-900/30',
        tags: ['Yii2', 'Vue.js', 'Chrome Extension', 'Keepa API', 'Stripe'],
    },
    {
        id: 'paysenz',
        delay: 100,
        bar: 'border-t-teal-500',
        badge: 'text-teal-600 dark:text-teal-400 bg-teal-50/50 dark:bg-teal-900/30',
        tags: ['Laravel', 'Passport (OAuth 2.0)', 'Mobile Wallets', 'Bank APIs'],
    },
    {
        id: 'usbangla',
        delay: 200,
        bar: 'border-t-purple-500',
        badge: 'text-purple-600 dark:text-purple-400 bg-purple-50/50 dark:bg-purple-900/30',
        tags: ['Laravel', 'Firebase', 'Passport (OAuth 2.0)', 'SSLCommerz'],
    },
    {
        id: 'events',
        delay: 100,
        bar: 'border-t-rose-500',
        badge: 'text-rose-600 dark:text-rose-400 bg-rose-50/50 dark:bg-rose-900/30',
        tags: ['Laravel', 'Vue.js', 'QR Codes', 'Payment Gateway'],
    },
] as const;

// Open source repos on GitHub. The id is the repo name.
export const ossProjects = [
    { id: 'go-mastery', icon: 'devicon-go-original-wordmark colored', tags: ['Go', 'Concurrency'] },
    { id: 'terraform-aws-mastery', icon: 'devicon-terraform-plain colored', tags: ['Terraform', 'AWS'] },
    { id: 'laravel-k8s-local', icon: 'devicon-kubernetes-plain colored', tags: ['Kubernetes', 'Docker'] },
    { id: 'p2p-wallet', icon: 'devicon-laravel-original colored', tags: ['Laravel', 'Vue 3'] },
    { id: 'php-design-patterns', icon: 'devicon-php-plain colored', tags: ['PHP', 'Design Patterns'] },
    { id: 'php-solid-principles', icon: 'devicon-php-plain colored', tags: ['PHP', 'SOLID'] },
] as const;
