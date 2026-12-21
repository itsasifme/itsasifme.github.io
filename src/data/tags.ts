// Icons for the small tech tags on project cards.
export const tagIcons = {
    'Laravel': 'devicon-laravel-original colored text-sm',
    'Go': 'devicon-go-plain colored text-base',
    'AWS': 'fab fa-aws text-sm text-[#FF9900]',
    'Terraform': 'devicon-terraform-plain colored text-sm',
    'Kubernetes': 'devicon-kubernetes-plain colored text-sm',
    'Argo CD': 'devicon-argocd-plain colored text-sm',
    'Yii2': 'devicon-yii-plain colored text-sm',
    'Vue.js': 'devicon-vuejs-plain colored text-sm',
    'Vue 3': 'devicon-vuejs-plain colored text-sm',
    'Chrome Extension': 'devicon-chrome-plain colored text-sm',
    'Keepa API': 'fas fa-chart-line text-sm text-amber-500',
    'Stripe': 'fab fa-stripe-s text-sm text-[#635BFF]',
    'Passport (OAuth 2.0)': 'fas fa-key text-sm text-slate-500 dark:text-slate-400',
    'Mobile Wallets': 'fas fa-wallet text-sm text-pink-500',
    'Bank APIs': 'fas fa-building-columns text-sm text-teal-500',
    'Firebase': 'devicon-firebase-plain colored text-sm',
    'SSLCommerz': 'fas fa-credit-card text-sm text-emerald-500',
    'QR Codes': 'fas fa-qrcode text-sm text-slate-700 dark:text-slate-300',
    'Payment Gateway': 'fas fa-credit-card text-sm text-emerald-500',
    'Concurrency': 'fas fa-shuffle text-sm text-cyan-500',
    'Docker': 'devicon-docker-plain colored text-sm',
    'PHP': 'devicon-php-plain colored text-base',
    'Design Patterns': 'fas fa-shapes text-sm text-teal-500',
    'SOLID': 'fas fa-layer-group text-sm text-purple-500',
} as const satisfies Record<string, string>;

/** A tag that has an icon. Using any other name is a type error. */
export type TagName = keyof typeof tagIcons;
