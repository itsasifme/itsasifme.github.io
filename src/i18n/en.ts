// All English text on the site. Other languages copy this shape.
// Strings marked "html" may hold simple tags like <strong> or <a>.

const en = {
    meta: {
        title: 'Md Asif Rahman | Lead Backend & Cloud Engineer',
        description:
            'Lead Backend & Cloud Engineer (7+ years). I build scalable web apps and APIs in Go and Laravel, from idea to production. My work spans architecture, hands-on development, cloud infrastructure, CI/CD and GitOps, currently for travel-booking platforms with millions of users.',
        ogDescription:
            'Lead Backend & Cloud Engineer (7+ years). I build scalable web apps and APIs in Go and Laravel, from idea to production. My work spans architecture, hands-on development, cloud infrastructure, CI/CD and GitOps, currently for travel-booking platforms with millions of users. EU Blue Card eligible · Open to the right role, remote or relocation.',
        ogImageAlt: 'Md Asif Rahman, Lead Backend and Cloud Engineer',
        jobTitle: 'Lead Backend & Cloud Engineer',
        locale: 'en_US',
        ogImage: '/images/og.png?v=2',
    },

    nav: {
        about: 'About',
        experience: 'Experience',
        projects: 'Projects',
        skills: 'Skills',
        background: 'Background',
        contact: 'Contact Me',
        toggleTheme: 'Toggle dark mode',
        openMenu: 'Open menu',
        language: 'Language',
    },

    // Shown on a page in another language, to people whose browser prefers this one.
    banner: {
        text: 'This page is also in English.',
        cta: 'Read in English',
        close: 'Close',
    },

    hero: {
        role: 'Lead Backend & Cloud Engineer',
        years: '7+ Years Experience',
        // html
        intro: `I build scalable web apps and APIs in <strong>Go</strong> and <strong>Laravel</strong>, from idea to production.
                    My work spans architecture, hands-on development, cloud infrastructure, CI/CD and GitOps, currently for travel-booking platforms with <span class="font-semibold text-slate-900 dark:text-white">millions of users</span>.`,
        location: 'Dhaka, Bangladesh · UTC+6',
        bdFlagAlt: 'Bangladesh flag',
        // html
        open: '<i class="fas fa-briefcase mr-1"></i>Open to the right role, remote or <i class="fas fa-plane-departure mr-1"></i>relocation',
        blueCard: 'EU Blue Card eligible',
        euFlagAlt: 'EU flag',
        chips: {
            leadership: 'Team Leadership',
            agile: 'Agile / CSM®',
            mentorship: 'Mentorship',
        },
        emailMe: 'Email Me',
        photoAlt: 'Asif Rahman',
        awsCertified: 'AWS Certified',
        solutionsArchitect: 'Solutions Architect',
        coreStack: 'Core Stack',
        goLaravel: 'Go & Laravel',
    },

    glance: {
        title: 'At a Glance',
        items: {
            years: { value: '7+', label: 'years', note: 'in backend engineering' },
            users: { value: 'Millions', label: 'of users', note: 'on the web and mobile apps I build for' },
            team: { value: '30+', label: 'engineers', note: "in the largest team I've led" },
            downloads: { value: '5M+', label: 'downloads', note: 'of the mobile apps I build APIs for' },
        },
    },

    impact: {
        title: 'Recent Impact',
        items: {
            speed: {
                value: '800 → 200 ms',
                label: 'API response time',
                note: 'After moving skyticket services from PHP to Go with concurrency',
            },
            uptime: {
                value: '99.9%',
                label: 'uptime',
                note: 'On EKS with ALB, WAF, Route 53, auto scaling and rolling updates',
            },
            cost: {
                value: '30%',
                label: 'lower AWS costs',
                note: 'By moving rarely used data to S3 Glacier and Glacier Deep Archive',
            },
        },
    },

    experience: {
        title: 'Experience',
        jobs: {
            adventure: {
                title: 'Assistant Manager (Engineering)',
                dates: 'Feb 2025 – Present',
                promotions: [
                    'Senior Software Engineer (Tech Lead) · Apr 2023 – Jan 2025',
                    'Software Engineer · Jan 2023 – Mar 2023',
                ],
                // text is html
                bullets: [
                    {
                        label: 'Architecture',
                        text: 'One of the lead backend architects for skyticket.jp and skyticket.com.',
                    },
                    { label: 'Scale', text: 'Backend APIs for web and mobile apps serving millions of users.' },
                    {
                        label: 'Microservices',
                        text: 'Moving the skyticket monolith to microservices with Laravel, Go and AWS.',
                    },
                    { label: 'Airline booking', text: 'Flight search and booking through GDS and NDC providers.' },
                    { label: 'Hotels', text: 'Hotel services in Go, with Kafka and Elasticsearch.' },
                    {
                        label: 'Performance',
                        text: 'Moved skyticket services from PHP to Go with concurrency, cutting API response time from 800 ms to 200 ms.',
                    },
                    {
                        label: 'Cloud and SRE',
                        text: 'Cloud infrastructure for the PCI DSS compliant global payment gateway, with AWS, Terraform, Kubernetes and Argo CD.',
                    },
                    {
                        label: 'Reliability',
                        text: '99.9% uptime on EKS with ALB, WAF, Route 53, auto scaling and rolling updates.',
                    },
                    {
                        label: 'Cost',
                        text: 'Cut AWS costs by 30% by moving rarely used data to S3 Glacier and Glacier Deep Archive.',
                    },
                    { label: 'Testing', text: '100% line and branch coverage with automated tests.' },
                    { label: 'Leadership', text: 'Led teams of up to 30+ engineers, as a Certified ScrumMaster®.' },
                    {
                        label: 'Growth',
                        text: "Joined as one of the company's first engineers and worked across 4 of its 6 development teams.",
                    },
                ],
            },
            unlocklive: {
                title: 'Software Engineer',
                dates: 'Jan 2020 – Dec 2022',
                promotions: [],
                bullets: [
                    {
                        label: 'SaaS',
                        text: 'Inventory app for Amazon sellers, with Stripe subscriptions. It parsed emails from many online stores with PHP regex to track orders, shipments, cancellations and refunds, with manual entry for every step from supplier to shipment or refund. A companion Chrome extension worked as an FBA calculator.',
                    },
                    {
                        label: 'Payments',
                        text: "Payment gateway with bKash, Nagad, Dutch-Bangla Bank, City Bank, Eastern Bank and 3 more, including merchant API, fees and withdrawals. Used by Bangladesh's Department of Shipping, the national maritime regulator.",
                    },
                    {
                        label: 'Department of Shipping',
                        text: 'Appointment booking and Bangla/English complaint modules for the <a href="https://erp.dos.gov.bd/" target="_blank" rel="noopener" class="text-primary hover:underline">ERP portal</a> of Bangladesh\'s maritime regulator, with Laravel and React.',
                    },
                ],
            },
            stsolutions: {
                title: 'Software Engineer',
                dates: 'Apr 2019 – Dec 2019',
                promotions: [],
                bullets: [
                    {
                        label: 'Airlines',
                        text: "Built the US-Bangla Airlines app (50k+ users) and a RESTful API wrapper around its foreign booking provider's API, which wasn't efficient for mobile. Also maintained Regent Airways' website and apps. Across both, 500+ transactions per hour.",
                    },
                    {
                        label: 'Events',
                        text: 'Event management platform with seat booking, QR code tickets, promo codes and online payments (bKash and online banking), built with Laravel and Vue.js.',
                    },
                    {
                        label: 'Admission',
                        text: 'School admission platform where parents find schools, read circulars and apply online, with a mobile API secured by Laravel Passport.',
                    },
                ],
            },
        },
    },

    projects: {
        title: 'Projects',
        workTitle: 'Work Projects',
        workIntro: 'Production systems I have built at work.',
        viewLive: 'View Live',
        work: {
            skyticket: {
                name: 'skyticket.jp',
                role: 'Architect',
                text: 'Major Japanese travel booking platform (OTA), moving to microservices with Kafka & Elasticsearch. One of its lead backend architects. Moving services from PHP to Go cut API response time from 800 ms to 200 ms.',
            },
            payment: {
                name: 'Payment Gateway',
                role: 'Cloud & SRE',
                text: 'Global payment gateway behind skyticket, PCI DSS compliant. Managing its cloud infrastructure and reliability, with vulnerability scanning in Tenable.',
            },
            amazon: {
                name: 'Amazon Seller SaaS',
                role: 'Full Stack',
                text: 'Inventory SaaS for Amazon sellers that tracked orders, shipments and refunds by parsing store emails, with Stripe subscriptions. Its companion Chrome extension, an FBA calculator, gave a Go / No-Go on each deal using web scraping and the Keepa API.',
            },
            paysenz: {
                name: 'Paysenz',
                role: 'Payments',
                text: "Payment gateway connecting merchants to bKash, Nagad, Dutch-Bangla Bank, City Bank, Eastern Bank and 3 more, with a merchant API, fee rates and withdrawals. Used by Bangladesh's Department of Shipping, the national maritime regulator.",
            },
            usbangla: {
                name: 'US Bangla App',
                role: 'API Dev',
                text: "Official airline app and its backend: a RESTful wrapper around the foreign booking provider's API, built for mobile. OAuth 2.0 with Laravel Passport and SSLCommerz payments.",
            },
            events: {
                name: 'Event Management',
                role: 'Full Stack',
                text: 'Event management platform with ticket booking, seat assignment, QR code tickets, promo codes, referrals and online payments through a local gateway (bKash and online banking).',
            },
        },
        ossTitle: 'Open Source',
        ossIntro: 'Personal projects where I go deep on one topic at a time.',
        oss: {
            'go-mastery': 'Go idioms, concurrency patterns and the standard library, with runnable examples.',
            'terraform-aws-mastery': 'AWS with Terraform: dev, staging and prod, reusable modules and S3 remote state.',
            'laravel-k8s-local': 'Laravel on a local Kubernetes cluster with one command, with CI that runs on kind.',
            'p2p-wallet': "A wallet that can't double spend: row locks, idempotency keys and money in integer cents.",
            'php-design-patterns': 'Creational, structural and behavioral design patterns, each with a runnable demo.',
            'php-solid-principles': 'SOLID principles in PHP, with a bad and a good example for each.',
        },
        allRepos: 'All repositories on GitHub',
    },

    // Tags and skill names that need a translation. Anything not listed shows as is.
    terms: {} as Record<string, string>,

    skills: {
        title: 'Skills',
        intro: 'Mostly backend and cloud, with the frontend side when the work needs it',
        groups: {
            backend: 'Backend',
            data: 'Data & Messaging',
            cloud: 'Cloud & Infrastructure',
            devops: 'DevOps & Operations',
            architecture: 'Architecture & Practices',
            frontend: 'Frontend & Tools',
        },
        ai: {
            title: 'AI-Assisted Engineering',
            text: 'I use AI every day to work faster and catch more mistakes. Claude Code is my main coding tool, then GitHub Copilot and ChatGPT. I use Gemini for general reasoning. I still check what they give me before anything ships.',
            uses: {
                coding: 'Coding and refactoring',
                review: 'Code review and tests',
                infra: 'Infra and debugging',
                docs: 'Docs and planning',
            },
        },
    },

    background: {
        title: 'Background',
        educationTitle: 'Education & Certifications',
        verifyOn: 'Verify on {site}',
        certs: {
            bsc: {
                title: 'B.Sc in Computer Science & Engineering',
                issuer: 'Daffodil International University',
                date: 'Graduated Jan 2019 · GPA: 3.79 / 4.00',
                text: 'Algorithms, data structures, databases, networking and software engineering.',
            },
            aws: {
                title: 'AWS Certified Solutions Architect – Associate',
                issuer: 'Amazon Web Services',
                date: 'Oct 2026 – Oct 2029',
                text: 'Designing secure, resilient and cost-efficient systems on AWS.',
            },
            csm: {
                title: 'Certified ScrumMaster® (CSM)',
                issuer: 'Scrum Alliance',
                date: 'Jun 2025 – Jun 2027',
                text: 'Sprint planning, reviews, retros and helping teams ship in short cycles.',
            },
            sql: {
                title: 'SQL (Advanced)',
                issuer: 'HackerRank',
                date: 'Jan 2025',
                text: 'Complex joins, subqueries, aggregations and writing efficient queries.',
            },
        },
        recognitionTitle: 'Recognition',
        awards: {
            silver: {
                title: 'Silver Award',
                date: 'Jul 2026',
                text: 'For adaptability and grit through every company change. One of the first engineers hired, and still on the team.',
            },
            integrity: {
                title: 'Best Integrity Award',
                date: 'Jul 2024',
                text: 'For honesty and ownership, always doing the right thing and owning the result.',
            },
            employee: {
                title: 'Best Employee Award',
                date: 'Feb 2024',
                text: 'For overall performance and impact on the team, recognized company-wide.',
            },
            teamwork: {
                title: 'Best Teamwork Award',
                date: 'Jul 2023',
                text: 'For clear communication and close collaboration across teams, helping others ship on time.',
            },
        },
        languagesTitle: 'Languages',
        languages: {
            english: { name: 'English', level: 'Professional' },
            bengali: { name: 'Bengali', level: 'Native' },
            german: { name: 'German', level: 'Learning' },
        },
    },

    notFound: {
        title: 'Page not found | Md Asif Rahman',
        heading: "This page doesn't exist",
        text: 'The link may be old or mistyped. Everything about me is on the home page.',
        back: 'Back to itsasif.me',
    },

    footer: {
        title: 'Hiring for a backend or cloud role?',
        // html
        text: 'EU Blue Card eligible · Open to the right role, remote or relocation.<br>The fastest way to reach me is email.',
        place: 'Dhaka, Bangladesh.',
    },
};

export default en;
export type Content = typeof en;
